import { and, eq, inArray, sql } from "drizzle-orm";
import { getDb } from "@/server/db";
import { backgroundJobs } from "@/server/db/schema";
import { logger } from "@/server/platform/logger";

export type JobType = "lecture.narration" | "lecture.video";
export type Job = typeof backgroundJobs.$inferSelect;
export type JobHandler = (payload: Record<string, unknown>) => Promise<Record<string, unknown> | void>;

const STALE_LOCK = sql`interval '20 minutes'`;

/** Enqueues a job unless an identical one (same type and version) is already queued or running. */
export async function enqueueJob(type: JobType, payload: { versionId: string } & Record<string, unknown>, createdById: string | null = null) {
  const db = getDb();
  const [existing] = await db
    .select()
    .from(backgroundJobs)
    .where(
      and(
        eq(backgroundJobs.type, type),
        inArray(backgroundJobs.status, ["queued", "running"]),
        sql`${backgroundJobs.payload}->>'versionId' = ${payload.versionId}`,
      ),
    )
    .limit(1);
  if (existing) return existing;
  const [job] = await db.insert(backgroundJobs).values({ type, payload, createdById }).returning();
  return job!;
}

/** Atomically claims the oldest runnable job (or one whose worker died mid-run). */
export async function claimNextJob(): Promise<Job | null> {
  const result = await getDb().execute(sql`
    update background_jobs set status = 'running', locked_at = now(), attempts = attempts + 1, updated_at = now()
    where id = (
      select id from background_jobs
      where (status = 'queued' and run_after <= now()) or (status = 'running' and locked_at < now() - ${STALE_LOCK})
      order by created_at
      limit 1
      for update skip locked
    )
    returning id`);
  const rows = (Array.isArray(result) ? result : (result as { rows: { id: string }[] }).rows) as { id: string }[];
  const claimed = rows[0];
  if (!claimed) return null;
  const [job] = await getDb().select().from(backgroundJobs).where(eq(backgroundJobs.id, claimed.id));
  return job ?? null;
}

export async function runJob(job: Job, handlers: Record<string, JobHandler>) {
  const db = getDb();
  const handler = handlers[job.type];
  try {
    if (!handler) throw new Error(`No handler for job type "${job.type}"`);
    const result = (await handler(job.payload)) ?? {};
    await db.update(backgroundJobs).set({ status: "succeeded", result, error: null, lockedAt: null }).where(eq(backgroundJobs.id, job.id));
    logger.info("job.succeeded", { jobId: job.id, type: job.type });
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const retry = job.attempts < job.maxAttempts;
    await db
      .update(backgroundJobs)
      .set({
        status: retry ? "queued" : "failed",
        error: message.slice(0, 2000),
        lockedAt: null,
        // Exponential backoff: 30 s, 60 s, 120 s…
        runAfter: retry ? new Date(Date.now() + 30_000 * 2 ** (job.attempts - 1)) : job.runAfter,
      })
      .where(eq(backgroundJobs.id, job.id));
    logger.error("job.failed", { jobId: job.id, type: job.type, retry, error });
  }
}

/** Processes runnable jobs one at a time until none remain (or `max` is reached). */
export async function runPendingJobs(handlers: Record<string, JobHandler>, max = 50) {
  let processed = 0;
  while (processed < max) {
    const job = await claimNextJob();
    if (!job) break;
    await runJob(job, handlers);
    processed += 1;
  }
  return processed;
}
