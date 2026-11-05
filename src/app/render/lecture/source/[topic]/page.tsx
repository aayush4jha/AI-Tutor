import { notFound } from "next/navigation";
import { RenderStage } from "@/components/lecture/render-stage";
import { lectureBodySchema } from "@/lib/content/lecture-schema";
import { prepareLecture } from "@/server/lectures/service";
import { env } from "@/server/platform/env";

export const dynamic = "force-dynamic";

/**
 * Development only: renders a lecture straight from its source file (with an estimated timeline), so authors
 * can preview and layout-check a script while writing it. `scripts/lectures-layout-check.ts` drives it.
 */
export default async function LectureSourcePreviewPage({ params }: { params: Promise<{ topic: string }> }) {
  if (process.env.NODE_ENV === "production") notFound();
  const { topic } = await params;
  const { authoredChapters } = await import("@content/index");
  const chapter = authoredChapters.find((c) => c.lectures?.[topic]);
  const lecture = chapter?.lectures?.[topic];
  if (!chapter || !lecture) notFound();
  const body = lectureBodySchema.parse({ summary: lecture.summary, scenes: lecture.scenes });
  const prepared = prepareLecture({ itemId: `source:${topic}`, versionId: `source:${topic}`, title: lecture.title, body }, null);
  return (
    <div style={{ width: 1280, height: 720, overflow: "hidden", background: "#0f1623" }}>
      <style>{"nextjs-portal { display: none !important; }"}</style>
      <RenderStage lecture={prepared} brand={`${env().APP_NAME} · ${chapter.name}`} />
    </div>
  );
}
