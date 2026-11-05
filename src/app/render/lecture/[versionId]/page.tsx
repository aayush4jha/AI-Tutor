import { notFound } from "next/navigation";
import { RenderStage } from "@/components/lecture/render-stage";
import { lectureBodySchema } from "@/lib/content/lecture-schema";
import { getLectureAssets, prepareLecture } from "@/server/lectures/service";
import { loadLectureVersion } from "@/server/media/narration";
import { verifyRenderToken } from "@/server/media/render-token";
import { env } from "@/server/platform/env";
import { assertUuid } from "@/server/platform/page";

export const dynamic = "force-dynamic";

/** Internal page used only by the video exporter (requires a signed, short-lived token). */
export default async function RenderLecturePage({ params, searchParams }: { params: Promise<{ versionId: string }>; searchParams: Promise<{ token?: string; brand?: string }> }) {
  const [{ versionId }, { token, brand }] = await Promise.all([params, searchParams]);
  assertUuid(versionId);
  if (!verifyRenderToken(versionId, token)) notFound();
  const { version, item } = await loadLectureVersion(versionId);
  const { narration } = await getLectureAssets(versionId);
  // Without narration the timeline is estimated: enough for layout checks; the exporter requires narration.
  const ready = narration?.status === "ready" ? narration : null;
  const prepared = prepareLecture(
    { itemId: item.id, versionId, title: version.title, body: lectureBodySchema.parse(version.body) },
    ready && { id: ready.id, durationMs: ready.durationMs ?? 0, timeline: ready.timeline ?? [], licence: ready.licence },
  );
  return (
    <div style={{ width: 1280, height: 720, overflow: "hidden", background: "#0f1623" }}>
      {/* Keep development overlays (Next.js dev tools) out of exported frames. */}
      <style>{"nextjs-portal { display: none !important; }"}</style>
      <RenderStage lecture={prepared} brand={brand ?? env().APP_NAME} />
    </div>
  );
}
