import assert from "node:assert/strict";
import { test } from "node:test";
import bcrypt from "bcryptjs";
import { resolveAdminEmail, resolveAdminHash } from "./credentials.ts";

test("base64 hash decodes to a 60-char $2a$12$ bcrypt hash that verifies", () => {
  const password = "test-password-not-real";
  const hash = bcrypt.hashSync(password, 12).replace(/^\$2[aby]\$/, "$2a$");
  const b64 = Buffer.from(hash, "utf8").toString("base64");
  const out = resolveAdminHash({ ADMIN_PASSWORD_HASH_B64: ` ${b64}\n`, ADMIN_PASSWORD_HASH: "x" });
  assert.equal(out.length, 60);
  assert.ok(out.startsWith("$2a$12$"));
  assert.equal(bcrypt.compareSync(password, out), true);
});

test("falls back to ADMIN_PASSWORD_HASH and normalises email", () => {
  assert.equal(resolveAdminHash({ ADMIN_PASSWORD_HASH: " $2a$12$abc " }), "$2a$12$abc");
  assert.equal(resolveAdminEmail({ ADMIN_EMAIL: "  Admin@Example.COM " }), "admin@example.com");
});
