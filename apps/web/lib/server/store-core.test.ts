import { test } from "node:test";
import assert from "node:assert/strict";
import { promises as fs } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BACKUP_KEEP, createStore } from "./store-core";

type Data = { items: { id: string }[] };
const seed = (): Data => ({ items: [{ id: "seed" }] });
const silent = () => undefined;

async function setup() {
  const dir = await fs.mkdtemp(join(tmpdir(), "aerovy-store-"));
  return { dir, file: join(dir, "data.json") };
}

test("missing file: seeds and writes it", async () => {
  const { file } = await setup();
  const store = createStore<Data>({ file, seed, log: silent });
  assert.deepEqual(await store.getAll("items"), [{ id: "seed" }]);
  const onDisk = JSON.parse(await fs.readFile(file, "utf8"));
  assert.deepEqual(onDisk.items, [{ id: "seed" }]);
});

test("valid file: reads stored rows and writes through mutate", async () => {
  const { file } = await setup();
  await fs.writeFile(file, JSON.stringify({ items: [{ id: "a" }] }));
  const store = createStore<Data>({ file, seed, log: silent });
  await store.mutate("items", (rows) => {
    rows.push({ id: "b" });
  });
  const onDisk = JSON.parse(await fs.readFile(file, "utf8"));
  assert.deepEqual(
    onDisk.items.map((r: { id: string }) => r.id),
    ["a", "b"],
  );
});

test("corrupt JSON: reads serve seed, writes reject, file untouched, no backup", async () => {
  const { dir, file } = await setup();
  const corrupt = '{"items": [{"id": "real-data"';
  await fs.writeFile(file, corrupt);
  const logged: unknown[] = [];
  const store = createStore<Data>({ file, seed, log: (_m, e) => logged.push(e) });

  assert.deepEqual(await store.getAll("items"), [{ id: "seed" }]);
  await assert.rejects(
    store.mutate("items", (rows) => {
      rows.push({ id: "x" });
    }),
    /refusing to write/,
  );
  assert.equal(await fs.readFile(file, "utf8"), corrupt);
  assert.equal((await fs.readdir(dir)).filter((n) => n.endsWith(".bak")).length, 0);
  assert.ok(logged.length >= 1, "the failure is logged");
});

test("transient read error is not cached: recovers once the file is readable", async () => {
  const { file } = await setup();
  // A directory at the data path makes readFile fail with EISDIR (not ENOENT).
  await fs.mkdir(file);
  const store = createStore<Data>({ file, seed, log: silent });

  assert.deepEqual(await store.getAll("items"), [{ id: "seed" }]);
  await assert.rejects(
    store.mutate("items", () => undefined),
    /refusing to write/,
  );

  await fs.rm(file, { recursive: true });
  await fs.writeFile(file, JSON.stringify({ items: [{ id: "real" }] }));
  assert.deepEqual(await store.getAll("items"), [{ id: "real" }]);
});

test("backup: one copy per day before the first write, pruned to BACKUP_KEEP", async () => {
  const { dir, file } = await setup();
  await fs.writeFile(file, JSON.stringify({ items: [{ id: "a" }] }));
  let current = new Date("2026-01-01T10:00:00Z");
  const store = createStore<Data>({ file, seed, log: silent, now: () => current });
  const write = (id: string) =>
    store.mutate("items", (rows) => {
      rows.push({ id });
    });
  const baks = async () => (await fs.readdir(dir)).filter((n) => n.endsWith(".bak")).sort();

  await write("first");
  assert.deepEqual(await baks(), ["data.json.2026-01-01.bak"]);
  const bak = JSON.parse(await fs.readFile(join(dir, "data.json.2026-01-01.bak"), "utf8"));
  assert.deepEqual(
    bak.items.map((r: { id: string }) => r.id),
    ["a"],
  );

  await write("second"); // same day: no new copy
  assert.equal((await baks()).length, 1);

  for (let d = 2; d <= 10; d++) {
    current = new Date(Date.UTC(2026, 0, d, 10));
    await write(`day-${d}`);
  }
  const kept = await baks();
  assert.equal(kept.length, BACKUP_KEEP);
  assert.equal(kept[0], "data.json.2026-01-04.bak");
  assert.equal(kept.at(-1), "data.json.2026-01-10.bak");
});
