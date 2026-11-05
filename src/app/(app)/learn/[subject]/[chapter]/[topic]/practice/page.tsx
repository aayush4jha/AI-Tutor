import { CheckCircle2, CircleAlert, NotebookPen, XCircle } from "lucide-react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { PracticeWorkspace } from "@/components/assessment/practice-workspace";
import { MasteryBadge } from "@/components/content/mastery-badge";
import { TopicHeader } from "@/components/learn/topic-header";
import { TopicTabs } from "@/components/learn/topic-tabs";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { IntervalBar } from "@/components/ui/meter";
import { cn } from "@/lib/cn";
import { pct } from "@/lib/format";
import { getPracticeQuestion, listPracticeQuestions, nextPracticeQuestion } from "@/server/assessment/practice";
import { requireStudent } from "@/server/auth/current-user";
import { getTopicContext } from "@/server/curriculum/topic-context";
import { orNotFound } from "@/server/platform/page";

export const metadata: Metadata = { title: "Practice" };

/** When the student arrives without choosing a question and has finished everything, say so once. */
function allDoneParam(list: { attempts: number; lastOutcome: string | null }[], q: string | undefined) {
  return !q && list.length > 0 && list.every((x) => x.attempts > 0 && x.lastOutcome === "correct") ? "&done=1" : "";
}

export default async function PracticePage({
  params,
  searchParams,
}: {
  params: Promise<{ subject: string; chapter: string; topic: string }>;
  searchParams: Promise<{ q?: string; done?: string }>;
}) {
  const user = await requireStudent("/learn");
  const [{ subject, chapter, topic }, { q, done }] = await Promise.all([params, searchParams]);
  const ctx = await orNotFound(getTopicContext(subject, chapter, topic, user.id));
  const list = await listPracticeQuestions(user.id, ctx.topic.id);
  const suggested = nextPracticeQuestion(list);
  const currentId = list.some((x) => x.questionId === q) ? q! : (suggested?.questionId ?? list[0]?.questionId);
  const current = list.find((x) => x.questionId === currentId);
  // Pin the question in the URL so any refresh keeps the student on the question (and solution) they're looking at.
  if (current && q !== current.questionId) redirect(`${ctx.base}/practice?q=${current.questionId}${allDoneParam(list, q)}`);
  const question = currentId ? await getPracticeQuestion(ctx.topic.id, currentId) : null;
  const next = currentId ? nextPracticeQuestion(list, currentId) : null;
  const m = ctx.self.mastery;
  const allDone = list.length > 0 && !suggested;
  const showAllDone = allDone && done === "1";

  return (
    <div className="mx-auto max-w-5xl">
      <TopicHeader ctx={ctx} />
      <TopicTabs base={ctx.base} current="practice" practiceCount={ctx.self.practiceCount} hasNotes={!!ctx.notes} lectureMinutes={ctx.self.lecture ? Math.max(1, Math.round(ctx.self.lecture.durationMs / 60000)) : null} />
      {!question || !current ? (
        <EmptyState icon={NotebookPen} title="Practice questions are being prepared" />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
          <div>
            {showAllDone && (
              <Callout tone="success" title="You've answered every question here correctly at least once." className="mb-5">
                Review any question below, try the chapter test, or move on to the next topic{ctx.next ? `: ${ctx.next.name}` : ""}.
              </Callout>
            )}
            <PracticeWorkspace
              key={question.questionId}
              topicId={ctx.topic.id}
              question={question}
              number={current.number}
              total={list.length}
              nextHref={next ? `?q=${next.questionId}` : null}
            />
          </div>
          <aside className="space-y-4">
            <Card>
              <CardBody>
                <p className="mb-3 text-sm font-semibold">Questions</p>
                <ol className="grid grid-cols-6 gap-1.5 lg:grid-cols-4">
                  {list.map((item) => {
                    const Icon = item.lastOutcome === "correct" ? CheckCircle2 : item.lastOutcome === "incorrect" ? XCircle : item.lastOutcome ? CircleAlert : null;
                    const status = item.lastOutcome === "correct" ? "answered correctly" : item.lastOutcome === "incorrect" ? "answered incorrectly" : item.lastOutcome ? "partially correct" : "not attempted";
                    return (
                      <li key={item.questionId}>
                        <Link
                          href={`?q=${item.questionId}`}
                          aria-current={item.questionId === currentId ? "true" : undefined}
                          aria-label={`Question ${item.number}, difficulty ${item.difficulty}, ${status}`}
                          className={cn(
                            "relative grid h-10 place-items-center rounded-[10px] border text-sm font-medium",
                            item.questionId === currentId ? "border-accent bg-accent-soft text-accent" : "border-border hover:bg-surface-2",
                          )}
                        >
                          {item.number}
                          {Icon && (
                            <Icon
                              aria-hidden
                              className={cn(
                                "absolute -top-1 -right-1 size-3.5 rounded-full bg-surface",
                                item.lastOutcome === "correct" ? "text-success" : item.lastOutcome === "incorrect" ? "text-danger" : "text-warning",
                              )}
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ol>
                <p className="mt-3 text-xs text-fg-subtle">Ordered from easiest to hardest. Unanswered and missed questions are offered first.</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold">Mastery</p>
                  <MasteryBadge level={m?.level} />
                </div>
                {m && m.evidenceCount > 0 ? (
                  <>
                    <IntervalBar estimate={m.estimate} low={m.intervalLow} high={m.intervalHigh} label={`Estimated ${pct(m.estimate)}`} />
                    <p className="mt-2 text-[13px] text-fg-muted">
                      About {pct(m.estimate)} (likely {pct(m.intervalLow)}–{pct(m.intervalHigh)}) from {m.evidenceCount} answers.
                    </p>
                  </>
                ) : (
                  <p className="text-[13px] text-fg-muted">Answer at least 4 questions and we&apos;ll estimate how well you&apos;ve mastered this topic.</p>
                )}
                <Link href="/progress#method" className="mt-2 block text-[13px] text-accent hover:underline">
                  How mastery is calculated
                </Link>
              </CardBody>
            </Card>
          </aside>
        </div>
      )}
    </div>
  );
}
