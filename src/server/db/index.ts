import { env } from "@/server/platform/env";
import { createDatabase, type Database, type DatabaseHandle } from "./connection";

export type { Database, Executor, Transaction } from "./connection";
export * as tables from "./schema";

// Cached on globalThis so dev-server hot reloads reuse one connection (PGlite allows one per data dir).
const globalForDb = globalThis as unknown as { __gurukulDb?: DatabaseHandle };

export function getDatabaseHandle(): DatabaseHandle {
  if (!globalForDb.__gurukulDb) {
    globalForDb.__gurukulDb = createDatabase(env().DATABASE_URL);
  }
  return globalForDb.__gurukulDb;
}

export function getDb(): Database {
  return getDatabaseHandle().db;
}

/** Tests and scripts install their own handle (e.g. in-memory PGlite). */
export function setDatabaseHandle(handle: DatabaseHandle | undefined) {
  globalForDb.__gurukulDb = handle;
}
