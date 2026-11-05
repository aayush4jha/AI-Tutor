import fs from "node:fs";
import path from "node:path";
import { PGlite } from "@electric-sql/pglite";
import type { ExtractTablesWithRelations } from "drizzle-orm";
import { drizzle as drizzleNodePg } from "drizzle-orm/node-postgres";
import { migrate as migrateNodePg } from "drizzle-orm/node-postgres/migrator";
import type { PgDatabase, PgQueryResultHKT, PgTransaction } from "drizzle-orm/pg-core";
import { drizzle as drizzlePglite } from "drizzle-orm/pglite";
import { migrate as migratePglite } from "drizzle-orm/pglite/migrator";
import pg from "pg";
import * as schema from "./schema";

export type Schema = typeof schema;
export type Database = PgDatabase<PgQueryResultHKT, Schema, ExtractTablesWithRelations<Schema>>;
export type Transaction = PgTransaction<PgQueryResultHKT, Schema, ExtractTablesWithRelations<Schema>>;
/** Either the database or an open transaction — services accept both. */
export type Executor = Database | Transaction;

export type DatabaseHandle = {
  db: Database;
  kind: "pglite" | "postgres";
  migrate: () => Promise<void>;
  close: () => Promise<void>;
};

const MIGRATIONS_FOLDER = path.resolve(process.cwd(), "drizzle");

function processAlive(pid: number) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

/**
 * Embedded PGlite is single-process: two processes opening the same data directory corrupt it silently.
 * A PID lock file next to the directory turns that into a clear error.
 */
export function pgliteLockOwner(dir: string): number | null {
  const lock = `${dir}.lock`;
  if (!fs.existsSync(lock)) return null;
  const pid = Number(fs.readFileSync(lock, "utf8").trim());
  return Number.isInteger(pid) && pid !== process.pid && processAlive(pid) ? pid : null;
}

function acquirePgliteLock(dir: string) {
  const owner = pgliteLockOwner(dir);
  if (owner) {
    throw new Error(
      `The embedded database at ${dir} is already open in process ${owner} (is "npm run dev" running?). ` +
        "Stop that process first, or use PostgreSQL (see docker-compose.yml).",
    );
  }
  const lock = `${dir}.lock`;
  fs.writeFileSync(lock, String(process.pid));
  const release = () => {
    try {
      if (fs.existsSync(lock) && fs.readFileSync(lock, "utf8").trim() === String(process.pid)) fs.rmSync(lock);
    } catch {
      /* best effort */
    }
  };
  process.once("exit", release);
  return release;
}

/**
 * `pglite://<dir>` → embedded PostgreSQL persisted to <dir> (zero-setup dev).
 * `pglite://memory` → in-memory (tests).
 * `postgres://…` → node-postgres connection pool (production).
 */
export function createDatabase(url: string): DatabaseHandle {
  if (url.startsWith("pglite://")) {
    const location = url.slice("pglite://".length);
    let client: PGlite;
    let release = () => {};
    if (location === "memory") {
      client = new PGlite();
    } else {
      const dir = path.resolve(process.cwd(), location);
      fs.mkdirSync(dir, { recursive: true });
      release = acquirePgliteLock(dir);
      client = new PGlite(dir);
    }
    const db = drizzlePglite({ client, schema }) as unknown as Database;
    return {
      db,
      kind: "pglite",
      migrate: () => migratePglite(db as never, { migrationsFolder: MIGRATIONS_FOLDER }),
      close: async () => {
        await client.close();
        release();
      },
    };
  }
  if (url.startsWith("postgres://") || url.startsWith("postgresql://")) {
    const pool = new pg.Pool({ connectionString: url, max: 10 });
    const db = drizzleNodePg({ client: pool, schema }) as unknown as Database;
    return {
      db,
      kind: "postgres",
      migrate: () => migrateNodePg(db as never, { migrationsFolder: MIGRATIONS_FOLDER }),
      close: () => pool.end(),
    };
  }
  throw new Error(`Unsupported DATABASE_URL scheme: ${url.split(":")[0]}`);
}
