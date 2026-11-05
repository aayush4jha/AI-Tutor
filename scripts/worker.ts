/**
 * Standalone job worker for deployments that run jobs outside the web server (JOB_RUNNER=off).
 * With embedded PGlite, don't run this alongside `npm run dev` — use the inline runner instead.
 */
import "./load-env";
import { getDatabaseHandle } from "@/server/db";
import { jobHandlers } from "@/server/jobs/handlers";
import { runPendingJobs } from "@/server/jobs/queue";

const once = process.argv.includes("--once");
const handle = getDatabaseHandle();
let stopping = false;
process.on("SIGINT", () => (stopping = true));
process.on("SIGTERM", () => (stopping = true));

do {
  const n = await runPendingJobs(jobHandlers, 10);
  if (n) console.log(`processed ${n} job(s)`);
  if (!once && !stopping) await new Promise((r) => setTimeout(r, 3000));
} while (!once && !stopping);
await handle.close();
