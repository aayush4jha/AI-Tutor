import { BookOpen, ChevronLeft, ChevronRight, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Markdown } from "@/components/content/markdown";
import { LessonSectionView } from "@/components/learn/lesson-section";
import { LessonTracker } from "@/components/learn/lesson-tracker";
import { TopicHeader } from "@/components/learn/topic-header";
import { TopicTabs } from "@/components/learn/topic-tabs";
import { Card, CardBody } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDate } from "@/lib/format";
import { requireStudent } from "@/server/auth/current-user";
import { getTopicPage } from "@/server/curriculum/queries";
import { getTopicContext } from "@/server/curriculum/topic-context";
import { SEED_REVIEW_NOTE } from "@/server/db/seed/demo-users";
import { orNotFound } from "@/server/platform/page";

type Params = { params: Promise<{ subject: string; chapter: string; topic: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { subject, chapter, topic } = await params;
  const page = await getTopicPage(subject, chapter, topic).catch(() => null);
  return { title: page?.topic.name ?? "Lesson" };
}

const PROVENANCE: Record<string, string> = {
  human: "Written by our academic team",
  ai_assisted: "Written with AI assistance",
  ai_generated: "Drafted with AI",
};

export default async function TopicLessonPage({ params }: Params) {
  const user = await requireStudent("/learn");
  const { subject, chapter, topic } = await params;
  const ctx = await orNotFound(getTopicContext(subject, chapter, topic, user.id));
  const lesson = ctx.lesson;

  return (
    <div className="mx-auto max-w-5xl">
      <TopicHeader ctx={ctx} />
      <TopicTabs base={ctx.base} current="lesson" practiceCount={ctx.self.practiceCount} hasNotes={!!ctx.notes} lectureMinutes={ctx.self.lecture ? Math.max(1, Math.round(ctx.self.lecture.durationMs / 60000)) : null} />
      {!lesson ? (
        <EmptyState icon={BookOpen} title="This lesson is being prepared">
          Its topic is part of the official syllabus. The lesson opens once it passes review.
        </EmptyState>
      ) : (
        <LessonTracker
          itemId={lesson.itemId}
          path={ctx.base}
          sections={lesson.body.sections.map((s) => ({ id: s.id, title: s.title }))}
          initialFurthest={ctx.self.lesson?.furthestSection ?? null}
          initiallyCompleted={!!ctx.self.lesson?.completed}
          practiceHref={ctx.self.practiceCount > 0 ? `${ctx.base}/practice` : null}
          practiceCount={ctx.self.practiceCount}
          next={ctx.next}
        >
          <div className="space-y-8">
            <div className="max-w-3xl">
              <Markdown className="text-[17px] leading-[1.75] text-fg-muted">{lesson.body.overview}</Markdown>
            </div>
            {ctx.objectives.length > 0 && (
              <Card className="bg-surface-2/50">
                <CardBody>
                  <p className="mb-2 text-sm font-semibold">By the end of this lesson you will be able to</p>
                  <ul className="list-disc space-y-1 pl-5 text-sm text-fg-muted marker:text-fg-subtle">
                    {ctx.objectives.map((o) => (
                      <li key={o}>{o}</li>
                    ))}
                  </ul>
                </CardBody>
              </Card>
            )}
            <div className="max-w-3xl space-y-10">
              {lesson.body.sections.map((section, i) => (
                <LessonSectionView key={section.id} section={section} index={i} itemId={lesson.itemId} />
              ))}
            </div>
            <p className="flex max-w-3xl items-start gap-2 border-t border-border pt-4 text-xs leading-relaxed text-fg-subtle">
              <ShieldCheck aria-hidden className="mt-px size-3.5 shrink-0" />
              {lesson.reviewNote === SEED_REVIEW_NOTE
                ? `Version ${lesson.versionNumber} · ${PROVENANCE[lesson.provenance]} · pilot content: equations, structure and answer keys checked automatically; subject-expert review pending.`
                : `Version ${lesson.versionNumber} · ${PROVENANCE[lesson.provenance]} · approved by ${lesson.reviewerName ?? "a reviewer"} on ${formatDate(lesson.reviewedAt)}.`}
            </p>
          </div>
        </LessonTracker>
      )}
      <nav aria-label="Topic navigation" className="no-print mt-10 flex justify-between gap-4 border-t border-border pt-6 text-sm">
        {ctx.prev ? (
          <Link href={ctx.prev.href} className="flex items-center gap-1.5 text-fg-muted hover:text-fg">
            <ChevronLeft aria-hidden className="size-4" />
            {ctx.prev.name}
          </Link>
        ) : (
          <span />
        )}
        {ctx.next && (
          <Link href={ctx.next.href} className="flex items-center gap-1.5 text-right text-fg-muted hover:text-fg">
            {ctx.next.name}
            <ChevronRight aria-hidden className="size-4" />
          </Link>
        )}
      </nav>
    </div>
  );
}
