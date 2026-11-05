import { Download, Film } from "lucide-react";
import type { Metadata } from "next";
import { LecturePlayer } from "@/components/lecture/lecture-player";
import { TopicHeader } from "@/components/learn/topic-header";
import { TopicTabs } from "@/components/learn/topic-tabs";
import { buttonClass } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { requireStudent } from "@/server/auth/current-user";
import { getTopicContext } from "@/server/curriculum/topic-context";
import { getLectureProgress, getPublishedTopicLecture, listBookmarks } from "@/server/lectures/service";
import { env } from "@/server/platform/env";
import { orNotFound } from "@/server/platform/page";

export const metadata: Metadata = { title: "Lecture" };

export default async function TopicLecturePage({ params }: { params: Promise<{ subject: string; chapter: string; topic: string }> }) {
  const user = await requireStudent("/learn");
  const { subject, chapter, topic } = await params;
  const ctx = await orNotFound(getTopicContext(subject, chapter, topic, user.id));
  const lecture = await getPublishedTopicLecture(ctx.topic.id);
  const [progress, bookmarks] = lecture
    ? await Promise.all([getLectureProgress(user.id, lecture.prepared.itemId), listBookmarks(user.id, lecture.prepared.itemId)])
    : [null, []];
  const narration = lecture?.assets.narration?.status === "ready" ? lecture.assets.narration : null;
  const video = lecture?.assets.video?.status === "ready" ? lecture.assets.video : null;
  // Never let a voice whose licence doesn't cover distribution reach students unannounced.
  const devVoice = narration?.licence === "development_only";

  const endLinks = [
    ...(ctx.self.practiceCount > 0 ? [{ label: "Practise this topic", href: `${ctx.base}/practice`, primary: true }] : []),
    { label: "Read the lesson", href: ctx.base },
    ...(ctx.next ? [{ label: `Next: ${ctx.next.name}`, href: `${ctx.next.href}/lecture` }] : []),
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <TopicHeader ctx={ctx} />
      <TopicTabs
        base={ctx.base}
        current="lecture"
        practiceCount={ctx.self.practiceCount}
        hasNotes={!!ctx.notes}
        lectureMinutes={lecture ? Math.max(1, Math.round(lecture.prepared.durationMs / 60000)) : null}
      />
      {!lecture ? (
        <EmptyState icon={Film} title="The lecture for this topic is being prepared">
          Read the lesson in the meantime — it covers the same material.
        </EmptyState>
      ) : (
        <>
          <LecturePlayer
            lecture={lecture.prepared}
            audioUrl={narration ? `/api/lectures/media/${narration.id}/audio` : null}
            initialPositionMs={progress?.completedAt ? 0 : (progress?.positionMs ?? 0)}
            initialBookmarks={bookmarks}
            eyebrow={`${ctx.chapter.name} · ${lecture.prepared.scenes.length} chapters · ${lecture.prepared.cues.length} segments`}
            brand={`${env().APP_NAME} · ${ctx.chapter.name}`}
            endLinks={endLinks}
            voiceNote={devVoice ? "Development narration voice — will be replaced by a licensed voice before launch." : null}
          />
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-fg-muted">
            <p className="max-w-2xl">{lecture.prepared.summary}</p>
            {video && (
              <a href={`/api/lectures/media/${video.id}/video?download=1`} className={buttonClass("secondary", "sm", "ml-auto")}>
                <Download aria-hidden className="size-4" />
                Download video for offline ({Math.round((video.byteSize ?? 0) / 1_000_000)} MB)
              </a>
            )}
          </div>
        </>
      )}
    </div>
  );
}
