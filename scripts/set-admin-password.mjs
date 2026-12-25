#!/usr/bin/env node
// Sets the admin password hash and session secret as GitHub Actions secrets, then re-runs the
// latest "Deploy Aerovy Web" run on main. Nothing secret is printed, logged or written to disk.
// Usage (from repo root, after `gh auth login`):  node scripts/set-admin-password.mjs

import { createRequire } from "node:module";
import { randomBytes } from "node:crypto";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import readline from "node:readline";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(resolve(root, "apps/web/package.json"));
const bcrypt = require("bcryptjs");

const MIN_LENGTH = 14;
const COST = 12;
const WORKFLOW = "Deploy Aerovy Web";
const say = (message) => process.stdout.write(`${message}\n`);

function askHidden(question) {
  return new Promise((resolvePromise) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    });
    let muted = false;
    rl._writeToOutput = (text) => {
      if (!muted) process.stdout.write(text);
    };
    process.stdout.write(question);
    muted = true;
    rl.question("", (answer) => {
      muted = false;
      process.stdout.write("\n");
      rl.close();
      resolvePromise(answer);
    });
  });
}

// Pipes a value into `gh secret set` through stdin, so it never appears in argv or logs.
function setSecret(name, value) {
  const result = spawnSync("gh", ["secret", "set", name], {
    input: value,
    stdio: ["pipe", "ignore", "ignore"],
  });
  return result.status === 0;
}

function rerunLatestDeploy() {
  const list = spawnSync(
    "gh",
    [
      "run",
      "list",
      "--workflow",
      WORKFLOW,
      "--branch",
      "main",
      "--limit",
      "1",
      "--json",
      "databaseId",
      "-q",
      ".[0].databaseId",
    ],
    { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
  );
  const runId = (list.stdout || "").trim();
  if (list.status !== 0 || !runId) return false;
  const rerun = spawnSync("gh", ["run", "rerun", runId], { stdio: ["ignore", "ignore", "ignore"] });
  return rerun.status === 0;
}

async function main() {
  const first = await askHidden("New admin password (min 14 characters, hidden): ");
  const second = await askHidden("Repeat password (hidden): ");

  if (first !== second) {
    console.error("The two entries do not match. Nothing was changed.");
    process.exit(1);
  }
  if (first.length < MIN_LENGTH) {
    console.error(`Password must be at least ${MIN_LENGTH} characters. Nothing was changed.`);
    process.exit(1);
  }

  const hash = bcrypt.hashSync(first, COST);
  const verified = bcrypt.compareSync(first, hash);
  if (!verified) {
    console.error("Hash verification failed. Nothing was changed.");
    process.exit(1);
  }

  const hashB64 = Buffer.from(hash, "utf8").toString("base64");
  const hashSet = setSecret("ADMIN_PASSWORD_HASH_B64", hashB64);
  say(hashSet ? "ADMIN_PASSWORD_HASH_B64 set." : "Failed to set ADMIN_PASSWORD_HASH_B64.");

  const sessionSecret = randomBytes(48).toString("base64");
  const sessionSet = setSecret("SESSION_SECRET", sessionSecret);
  say(
    sessionSet
      ? "SESSION_SECRET set (existing admin sessions are now invalid)."
      : "Failed to set SESSION_SECRET.",
  );

  if (!hashSet || !sessionSet) {
    console.error("Deploy not re-run because a secret was not set.");
    process.exit(1);
  }

  say(
    rerunLatestDeploy()
      ? `Re-ran latest "${WORKFLOW}" run on main.`
      : `Could not re-run "${WORKFLOW}"; run it manually.`,
  );
}

main().catch(() => {
  console.error("Unexpected error. Nothing secret was printed.");
  process.exit(1);
});
