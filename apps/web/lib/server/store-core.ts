// File-store engine, kept free of "server-only" so it can be unit-tested.
// Used by store.ts with the real data file.
import { promises as fs } from "node:fs";
import { basename, dirname, join } from "node:path";

export const BACKUP_KEEP = 7;

export type StoreOptions<T extends object> = {
  file: string;
  seed: () => T;
  fixPhotos?: (data: T) => T;
  now?: () => Date;
  log?: (message: string, err?: unknown) => void;
};

const isENOENT = (err: unknown) => (err as NodeJS.ErrnoException)?.code === "ENOENT";
const exists = (p: string) =>
  fs.access(p).then(
    () => true,
    () => false,
  );
const dayOf = (d: Date) => d.toISOString().slice(0, 10);
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Thrown internally when the file exists but cannot be read or parsed.
class ReadFailure extends Error {}

export function createStore<T extends object>(opts: StoreOptions<T>) {
  const now = opts.now ?? (() => new Date());
  const log = opts.log ?? ((message: string, err?: unknown) => console.error(message, err));
  const fixPhotos = opts.fixPhotos ?? ((d: T) => d);

  let cache: T | null = null;
  let loading: Promise<T> | null = null;
  let queue: Promise<unknown> = Promise.resolve();
  let backedUpDay: string | null = null;

  async function persist(data: T) {
    await fs.mkdir(dirname(opts.file), { recursive: true });
    await backupOncePerDay();
    const tmp = `${opts.file}.${process.pid}.${Math.random().toString(36).slice(2, 8)}.tmp`;
    await fs.writeFile(tmp, JSON.stringify(data, null, 2));
    await fs.rename(tmp, opts.file);
  }

  // Copies the live file to <file>.YYYY-MM-DD.bak before the first write of each day.
  async function backupOncePerDay() {
    const day = dayOf(now());
    if (backedUpDay === day) return;
    const bak = `${opts.file}.${day}.bak`;
    if (!(await exists(bak)) && (await exists(opts.file))) {
      await fs.copyFile(opts.file, bak);
    }
    backedUpDay = day;
    await pruneBackups();
  }

  async function pruneBackups() {
    const dir = dirname(opts.file);
    const re = new RegExp(`^${escapeRe(basename(opts.file))}\\.\\d{4}-\\d{2}-\\d{2}\\.bak$`);
    const names = (await fs.readdir(dir)).filter((n) => re.test(n)).sort();
    const stale = names.slice(0, Math.max(0, names.length - BACKUP_KEEP));
    for (const name of stale) await fs.rm(join(dir, name), { force: true });
  }

  async function doLoad(): Promise<T> {
    let raw: string;
    try {
      raw = await fs.readFile(opts.file, "utf8");
    } catch (err) {
      if (!isENOENT(err)) throw new ReadFailure("read failed", { cause: err });
      const seeded = opts.seed();
      await persist(seeded);
      cache = seeded;
      return seeded;
    }
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch (err) {
      throw new ReadFailure("parse failed", { cause: err });
    }
    if (!parsed || typeof parsed !== "object") {
      throw new ReadFailure("data file is not an object");
    }
    cache = fixPhotos({ ...opts.seed(), ...(parsed as Partial<T>) } as T);
    return cache;
  }

  // Single-flight load. On a read/parse failure, serves the seed without caching,
  // so the next call re-reads the file and writes stay disabled (see mutate).
  async function load(): Promise<T> {
    if (cache) return cache;
    loading ??= doLoad().finally(() => {
      loading = null;
    });
    try {
      return await loading;
    } catch (err) {
      if (!(err instanceof ReadFailure)) throw err;
      log("[store] data file unreadable; serving seed without caching, writes disabled", err.cause);
      return opts.seed();
    }
  }

  async function getAll<K extends keyof T>(name: K): Promise<T[K]> {
    return (await load())[name];
  }

  // Serialised read-modify-write. Refuses to write when the data file could not be loaded,
  // so a transient read error can never overwrite real data with the seed.
  function mutate<K extends keyof T, R>(name: K, fn: (rows: T[K]) => R): Promise<R> {
    const run = queue.then(async () => {
      const data = await load();
      if (!cache) throw new Error("Data store unavailable: refusing to write");
      const out = fn(data[name]);
      await persist(data);
      return out;
    });
    queue = run.catch(() => undefined);
    return run;
  }

  return { getAll, mutate };
}
