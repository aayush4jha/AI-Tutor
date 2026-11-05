import { BookOpen, ClipboardList, FileText, MessageCircleQuestion, NotebookPen, PlayCircle, Sigma, Timer } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { MasteryBadge } from "@/components/content/mastery-badge";
import { Badge, ExamTags, SubjectTag } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Breadcrumbs } from "@/components/ui/page-header";
import { cn } from "@/lib/cn";
import { plural } from "@/lib/format";
import { requireStudent } from "@/server/auth/current-user";
import { getChapterBySlugs, getChapterTests, getChapterTopics, getPublishedMaterial } from "@/server/curriculum/queries";
import { orNotFound } from "@/server/platform/page";

type Params = { params: Promise<{ subject: string; chapter: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { subject, chapter } = await params;
  const row = await getChapterBySlugs(subject, chapter).catch(() => null);
  return { title: row?.chapter.name ?? "Chapter" };
}

const mmss = (ms: number) => `${Math.floor(ms / 60000)}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}`;

function StudyStatus({ topic }: { topic: Awaited<ReturnType<typeof getChapterTopics>>[number] }) {
  const { lesson, lecture } = topic;
  if (lesson?.completed && lecture?.completed) return <span className="text-xs font-medium text-success">Lecture and lesson done</span>;
  if (lecture?.completed) return <span className="text-xs font-medium text-success">Lecture watched</span>;
  if (lesson?.completed) return <span className="text-xs font-medium text-success">Lesson complete</span>;
  if (lecture && lecture.positionMs > 0) {
    return (
      <span className="text-xs text-fg-muted">
        Lecture {mmss(lecture.positionMs)} / {mmss(lecture.durationMs)}
      </span>
    );
  }
  if (lesson) {
    return (
      <span className="text-xs text-fg-muted">
        Section {lesson.furthestSection + 1} of {lesson.sectionsTotal}
      </span>
    );
  }
  return <span className="text-xs text-fg-subtle">Not started</span>;
}

export default async function ChapterPage({ params }: Params) {
  const user = await requireStudent("/learn");
  const { subject: subjectSlug, chapter: chapterSlug } = await params;
  const { chapter, subject, unit } = await orNotFound(getChapterBySlugs(subjectSlug, chapterSlug));
  const [topics, testRows, formulas] = await Promise.all([
    getChapterTopics(chapter.id, subjectSlug, chapterSlug, user.id),
    getChapterTests(chapter.id, user.id),
    getPublishedMaterial(chapter.id, "formula_sheet", null),
  ]);
  const open = chapter.availability === "available";
  const exams = [...new Set(topics.flatMap((t) => t.exams))];
  const completed = topics.filter((t) => t.studied).length;

  return (
    <div className="mx-auto max-w-6xl">
      <Breadcrumbs items={[{ label: "Syllabus", href: "/learn" }, { label: subject.name, href: `/learn/${subject.slug}` }, { label: chapter.name }]} />
      <header className="mb-8">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <SubjectTag slug={subject.slug} name={`${subject.name} · ${unit.name}`} />
          <Badge tone="outline">Class {chapter.classLevel}</Badge>
          <ExamTags exams={exams} />
        </div>
        <h1 className="font-serif text-[32px] leading-tight font-semibold tracking-tight">{chapter.name}</h1>
        {chapter.description && <p className="mt-3 max-w-3xl text-[15px] text-fg-muted">{chapter.description}</p>}
      </header>

      {!open ? (
        <>
          <Callout tone="info" title="This chapter is being prepared" className="mb-6">
            Its topics are mapped to the official syllabus below. Lessons, practice and tests open once they pass review.
          </Callout>
          <Card>
            <CardHeader>
              <CardTitle>Topics in the official syllabus</CardTitle>
            </CardHeader>
            <CardBody>
              <ol className="divide-y divide-border">
                {topics.map((t, i) => (
                  <li key={t.id} className="flex items-center justify-between gap-4 py-2.5 text-sm">
                    <span>
                      <span className="mr-3 font-mono text-xs text-fg-subtle">{String(i + 1).padStart(2, "0")}</span>
                      {t.name}
                    </span>
                    <ExamTags exams={t.exams} />
                  </li>
                ))}
              </ol>
            </CardBody>
          </Card>
        </>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
          <section aria-labelledby="topics-heading">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 id="topics-heading" className="text-[15px] font-semibold">
                Topics
              </h2>
              <span className="text-sm text-fg-muted">
                {completed} of {plural(topics.length, "topic")} studied
              </span>
            </div>
            <ol className="space-y-3">
              {topics.map((t, i) => (
                <li key={t.id}>
                  <Card className={cn(t.studied && "border-success/30")}>
                    <CardBody className="flex flex-col gap-4 sm:flex-row sm:items-center">
                      <span
                        aria-hidden
                        className={cn(
                          "grid size-9 shrink-0 place-items-center rounded-full font-mono text-sm",
                          t.studied ? "bg-success-soft text-success" : "bg-surface-2 text-fg-muted",
                        )}
                      >
                        {i + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <Link href={t.href} className="font-medium hover:text-accent">
                          {t.name}
                        </Link>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                          <StudyStatus topic={t} />
                          <span className="inline-flex items-center gap-1 text-xs text-fg-subtle">
                            <Timer aria-hidden className="size-3.5" />
                            {t.estimatedMinutes} min
                          </span>
                          <ExamTags exams={t.exams} />
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                        <MasteryBadge level={t.mastery?.level} />
                        {t.lecture && (
                          <ButtonLink href={`${t.href}/lecture`} size="sm" variant={t.studied ? "secondary" : "primary"}>
                            <PlayCircle aria-hidden className="size-3.5" />
                            Watch · {Math.max(1, Math.round(t.lecture.durationMs / 60000))} min
                          </ButtonLink>
                        )}
                        <ButtonLink href={t.href} size="sm" variant="secondary">
                          <BookOpen aria-hidden className="size-3.5" />
                          {t.lesson?.completed ? "Review" : t.lesson ? "Continue" : "Read"}
                        </ButtonLink>
                        {t.practiceCount > 0 && (
                          <ButtonLink href={`${t.href}/practice`} size="sm" variant="secondary">
                            <NotebookPen aria-hidden className="size-3.5" />
                            Practice
                          </ButtonLink>
                        )}
                      </div>
                    </CardBody>
                  </Card>
                </li>
              ))}
            </ol>
          </section>

          <aside className="space-y-4">
            {testRows.map(({ test, attempts }) => {
              const finished = attempts.filter((a) => a.status !== "in_progress");
              const running = attempts.find((a) => a.status === "in_progress");
              const best = finished.reduce<number | null>((m, a) => (a.score !== null && (m === null || a.score > m) ? a.score : m), null);
              return (
                <Card key={test.id}>
                  <CardHeader>
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <ClipboardList aria-hidden className="size-4 text-accent" />
                        Chapter test
                      </CardTitle>
                      <CardDescription>
                        {test.durationMinutes} minutes · timed · JEE marking
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardBody className="space-y-3">
                    {best !== null && (
                      <p className="text-sm text-fg-muted">
                        Best score <span className="font-semibold text-fg">{best}</span> / {finished[0]!.maxScore} · {plural(finished.length, "attempt")}
                      </p>
                    )}
                    <ButtonLink href={running ? `/exam/${running.id}` : `/tests/${test.id}`} className="w-full" variant={running ? "accent" : "primary"}>
                      {running ? "Resume test" : finished.length ? "View test & reattempt" : "View test"}
                    </ButtonLink>
                  </CardBody>
                </Card>
              );
            })}
            <Card>
              <CardBody className="space-y-1 p-2">
                {formulas && (
                  <Link href={`/learn/${subject.slug}/${chapter.slug}/formulas`} className="flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm hover:bg-surface-2">
                    <Sigma aria-hidden className="size-4 text-fg-subtle" />
                    Formula sheet
                  </Link>
                )}
                <Link href="/doubts" className="flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm hover:bg-surface-2">
                  <MessageCircleQuestion aria-hidden className="size-4 text-fg-subtle" />
                  Ask a doubt about this chapter
                </Link>
                <Link href="/progress" className="flex items-center gap-3 rounded-[10px] px-3 py-2.5 text-sm hover:bg-surface-2">
                  <FileText aria-hidden className="size-4 text-fg-subtle" />
                  My mastery by topic
                </Link>
              </CardBody>
            </Card>
          </aside>
        </div>
      )}
    </div>
  );
}
