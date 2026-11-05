import { logger } from "@/server/platform/logger";
import { jobHandlers } from "./handlers";
import { runPendingJobs } from "./queue";

const state = globalThis as unknown as { __gurukulJobRunner?: { timer: ReturnType<typeof setInterval>; busy: boolean } };

/** Polls the job table from inside the web server (development and single-instance deployments). */
export function startInlineJobRunner(intervalMs = 3000) {
  if (state.__gurukulJobRunner) return;
  const runner = { busy: false, timer: setInterval(() => void tick(), intervalMs) };
  state.__gurukulJobRunner = runner;
  runner.timer.unref?.();
  async function tick() {
    if (runner.busy) return;
    runner.busy = true;
    try {
      await runPendingJobs(jobHandlers, 5);
    } catch (error) {
      logger.error("jobs.inline_runner_error", { error });
    } finally {
      runner.busy = false;
    }
  }
  logger.info("jobs.inline_runner_started", { intervalMs });
}

/** Lets a request handler nudge the runner instead of waiting for the next poll. */
export function kickInlineJobRunner() {
  const runner = state.__gurukulJobRunner;
  if (!runner || runner.busy) return;
  runner.busy = true;
  void runPendingJobs(jobHandlers, 5)
    .catch((error) => logger.error("jobs.inline_runner_error", { error }))
    .finally(() => (runner.busy = false));
}
