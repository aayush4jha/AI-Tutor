/**
 * Renders narration for every published lecture that doesn't have it yet (or all, with --force).
 *   npm run lectures:render [-- --force] [-- --only <topic-slug>]
 * Runs in this process, so stop `npm run dev` first when using the embedded database.
 */
import "./load-env";
import { and, eq, isNotNull } from "drizzle-orm";
import { getDatabaseHandle } from "@/server/db";
import { contentItems, lectureAssets, topics } from "@/server/db/schema";
import { jobHandlers } from "@/server/jobs/handlers";
import { enqueueJob, runPendingJobs } from "@/server/jobs/queue";
import { getSpeechSynthesizer } from "@/server/media/speech";

const force = process.argv.includes("--force");
const onlyIndex = process.argv.indexOf("--only");
const only = onlyIndex >= 0 ? process.argv[onlyIndex + 1] : undefined;

const synth = getSpeechSynthesizer();
if (!synth || !(await synth.isAvailable())) {
  console.log("No speech synthesizer available (TTS_PROVIDER). Lectures will play with the device's voice until narration is rendered.");
  process.exit(0);
}
if (synth.licence === "development_only") {
  console.log(`Using "${synth.id}" voice "${synth.voice}" — development only; not licensed for commercial distribution.`);
}

const handle = getDatabaseHandle();
const rows = await handle.db
  .select({ versionId: contentItems.publishedVersionId, title: contentItems.title, topic: topics.slug })
  .from(contentItems)
  .innerJoin(topics, eq(topics.id, contentItems.topicId))
  .where(and(eq(contentItems.kind, "lecture"), isNotNull(contentItems.publishedVersionId)));

let queued = 0;
for (const row of rows) {
  if (only && row.topic !== only) continue;
  const [asset] = await handle.db
    .select()
    .from(lectureAssets)
    .where(and(eq(lectureAssets.contentVersionId, row.versionId!), eq(lectureAssets.kind, "narration")));
  if (asset?.status === "ready" && !force) continue;
  await enqueueJob("lecture.narration", { versionId: row.versionId!, force });
  queued += 1;
  console.log(`  • queued: ${row.title}`);
}
const started = Date.now();
const processed = await runPendingJobs(jobHandlers, 100);
console.log(`Rendered ${processed} of ${queued} lecture narration(s) in ${((Date.now() - started) / 1000).toFixed(0)} s.`);
await handle.close();
