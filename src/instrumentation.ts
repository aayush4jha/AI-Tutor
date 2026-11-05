export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs" || process.env.NEXT_PHASE === "phase-production-build") return;
  const { env } = await import("./server/platform/env");
  if (env().JOB_RUNNER === "inline") {
    const { startInlineJobRunner } = await import("./server/jobs/inline-runner");
    startInlineJobRunner();
  }
}
