import "./load-env";
import fs from "node:fs";
import path from "node:path";
import { sql } from "drizzle-orm";
import { env } from "@/server/platform/env";
import { createDatabase, pgliteLockOwner } from "@/server/db/connection";

if (process.env.NODE_ENV === "production") {
  console.error("Refusing to reset a production database.");
  process.exit(1);
}

const url = env().DATABASE_URL;
if (url.startsWith("pglite://") && url !== "pglite://memory") {
  const dir = path.resolve(process.cwd(), url.slice("pglite://".length));
  const owner = pgliteLockOwner(dir);
  if (owner) {
    console.error(`The embedded database is open in process ${owner} (is "npm run dev" running?). Stop it before resetting.`);
    process.exit(1);
  }
  fs.rmSync(dir, { recursive: true, force: true });
  fs.rmSync(`${dir}.lock`, { force: true });
  console.log(`Removed ${dir}`);
} else {
  const handle = createDatabase(url);
  await handle.db.execute(sql`drop schema if exists public cascade`);
  await handle.db.execute(sql`drop schema if exists drizzle cascade`);
  await handle.db.execute(sql`create schema public`);
  await handle.close();
  console.log("Dropped and recreated schema public.");
}

const { execSync } = await import("node:child_process");
execSync("npm run --silent db:migrate && npm run --silent db:seed", { stdio: "inherit" });
