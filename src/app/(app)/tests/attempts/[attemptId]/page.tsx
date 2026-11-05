import { ArrowRight, CheckCircle2, ChevronDown, CircleAlert, CircleDashed, Clock, MessageCircleQuestion, RotateCcw, XCircle } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { describeMarking } from "@/components/assessment/marking";
import { InlineMarkdown, Markdown } from "@/components/content/markdown";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { Card, CardBody, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Meter } from "@/components/ui/meter";
import { Breadcrumbs } from "@/components/ui/page-header";
import { Stat } from "@/components/ui/stat";
import { cn } from "@/lib/cn";
import { formatDateTime, formatDuration, pct, signed } from "@/lib/format";
import { getAttemptAnalysis, MISTAKE_CATEGORY_LABEL, type MistakeCategory } from "@/server/assessment/tests";
import { requireStudent } from "@/server/auth/current-user";
import { assertUuid, orNotFound } from "@/server/platform/page";

export const metadata: Metadata = { title: "Test analysis" };

const OUTCOME = {
  correct: { label: "Correct", icon: CheckCircle2, cls: "text-success" },
  partially_correct: { label: "Partially correct", icon: CircleAlert, cls: "text-warning" },
  incorrect: { label: "Incorrect", icon: XCircle, cls: "text-danger" },
  unattempted: { label: "Not attempted", icon: CircleDashed, cls: "text-fg-subtle" },
};

const CATEGORY_HELP: Record<MistakeCategory, string> = {
  on_track: "Right, within 1.5× the expected time.",
  slow_correct: "Right, but took over 1.5× the expected time — worth practising for speed.",
  partial: "Some correct options chosen and no wrong ones.",
  rushed_error: "Wrong after under a third of the expected time — possibly careless or a guess.",
  concept_or_method: "Wrong after a real attempt — revisit the concept or method.",
  unattempted: "Skipped.",
};
const CATEGORY_ORDER: MistakeCategory[] = ["on_track", "slow_correct", "partial", "concept_or_method", "rushed_error", "unattempted"];

export default async function AnalysisPage({ params }: { params: Promise<{ attemptId: string }> }) {
  const user = await requireStudent("/tests");
  const { attemptId } = await params;
  assertUuid(attemptId);
  const a = await orNotFound(getAttemptAnalysis(user.id, attemptId));
  const { summary } = a;
  const maxTime = Math.max(...a.questions.map((q) => Math.max(q.timeSpentMs, q.estimatedSeconds * 1000)), 1);
  const delta = a.previousAttempt ? summary.score - a.previousAttempt.score : null;

  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumbs items={[{ label: "Tests", href: "/tests" }, { label: a.test.title, href: `/tests/${a.test.id}` }, { label: `Attempt ${a.attempt.attemptNumber}` }]} />
      <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-[30px] font-semibold tracking-tight">Your analysis</h1>
          <p className="mt-1 text-fg-muted">
            {a.test.title} · attempt {a.attempt.attemptNumber} · submitted {formatDateTime(a.attempt.submittedAt)}
          </p>
        </div>
        <div className="flex gap-2">
          <ButtonLink href={`/tests/${a.test.id}`} variant="secondary">
            <RotateCcw aria-hidden className="size-4" />
            Reattempt
          </ButtonLink>
        </div>
      </header>

      {a.attempt.status === "auto_submitted" && (
        <Callout tone="warning" title="Time ran out" className="mb-6">
          The test was submitted automatically at the deadline with the answers you had saved.
        </Callout>
      )}

      <Card className="mb-6">
        <CardBody className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-10">
          <div>
            <p className="text-[13px] text-fg-muted">Score</p>
            <p className="mt-1 text-[52px] leading-none font-semibold tracking-tight">
              {summary.score}
              <span className="text-2xl font-normal text-fg-subtle"> / {summary.maxScore}</span>
            </p>
            {delta !== null && (
              <p className={cn("mt-2 text-sm font-medium", delta >= 0 ? "text-success" : "text-danger")}>
                {signed(delta)} vs attempt {a.previousAttempt!.attemptNumber}
              </p>
            )}
          </div>
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            <Stat label="Accuracy" value={pct(summary.accuracy)} hint={`${summary.correct} of ${summary.attempted} attempted`} />
            <Stat label="Attempted" value={`${summary.attempted}/${a.questions.length}`} hint={`${summary.unattempted} skipped`} />
            <Stat label="Negative marks" value={summary.negativeMarks} hint={`${summary.incorrect} wrong`} />
            <Stat label="Time used" value={formatDuration(summary.durationMs)} hint={`of ${a.test.durationMinutes} min`} />
          </div>
        </CardBody>
      </Card>

      {a.remediation.length > 0 && (
        <section aria-labelledby="fix-first" className="mb-6">
          <h2 id="fix-first" className="mb-3 text-[15px] font-semibold">
            Fix these first
          </h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {a.remediation.map((t) => (
              <Card key={t.topicId}>
                <CardBody>
                  <p className="font-medium">{t.name}</p>
                  <p className="mt-1 text-[13px] text-fg-muted">{t.reason}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {t.lessonHref && (
                      <ButtonLink href={t.lessonHref} size="sm" variant="secondary">
                        Lesson
                      </ButtonLink>
                    )}
                    {t.practiceHref && (
                      <ButtonLink href={t.practiceHref} size="sm">
                        Practise
                        <ArrowRight aria-hidden className="size-3.5" />
                      </ButtonLink>
                    )}
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        </section>
      )}

      <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>By section</CardTitle>
          </CardHeader>
          <CardBody className="space-y-5">
            {a.sections.map((s) => (
              <div key={s.id}>
                <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium">{s.title}</span>
                  <span className="shrink-0 tabular-nums">
                    <span className="font-semibold">{s.score}</span>
                    <span className="text-fg-subtle"> / {s.maxScore}</span>
                  </span>
                </div>
                <Meter value={Math.max(0, s.score)} max={s.maxScore} label={`${s.title}: ${s.score} of ${s.maxScore}`} />
                <p className="mt-1 text-xs text-fg-subtle">
                  {s.correct} correct · {s.attempted} of {s.total} attempted · {describeMarking(s.marking)}
                </p>
              </div>
            ))}
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Likely causes</CardTitle>
              <CardDescription>Heuristics from your answer and the time you spent — a starting point, not a verdict.</CardDescription>
            </div>
          </CardHeader>
          <CardBody>
            <ul className="divide-y divide-border">
              {CATEGORY_ORDER.filter((c) => a.categories[c]).map((c) => (
                <li key={c} className="flex items-start justify-between gap-4 py-2.5">
                  <span>
                    <span className="block text-sm font-medium">{MISTAKE_CATEGORY_LABEL[c]}</span>
                    <span className="block text-xs text-fg-muted">{CATEGORY_HELP[c]}</span>
                  </span>
                  <span className="text-lg font-semibold tabular-nums">{a.categories[c]}</span>
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>By topic</CardTitle>
        </CardHeader>
        <CardBody className="overflow-x-auto">
          <table className="w-full min-w-[520px] text-sm tabular-nums">
            <thead>
              <tr className="text-left text-[13px] text-fg-subtle">
                <th className="py-2 font-medium">Topic</th>
                <th className="py-2 font-medium">Correct</th>
                <th className="w-40 py-2 font-medium">Accuracy (attempted)</th>
                <th className="py-2 text-right font-medium">Marks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {a.topics.map((t) => (
                <tr key={t.topicId}>
                  <td className="py-2.5 pr-3">
                    {t.lessonHref ? (
                      <Link href={t.lessonHref} className="hover:text-accent">
                        {t.name}
                      </Link>
                    ) : (
                      t.name
                    )}
                  </td>
                  <td className="py-2.5 text-fg-muted">
                    {t.correct}/{t.total}
                  </td>
                  <td className="py-2.5 pr-4">
                    {t.accuracy === null ? (
                      <span className="text-xs text-fg-subtle">Not attempted</span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Meter size="sm" value={t.accuracy} label={`${t.name} accuracy`} />
                        <span className="w-10 shrink-0 text-right text-xs">{pct(t.accuracy)}</span>
                      </div>
                    )}
                  </td>
                  <td className="py-2.5 text-right font-medium">
                    {t.marks}
                    <span className="font-normal text-fg-subtle"> / {t.maxMarks}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardBody>
      </Card>

      <Card className="mb-8">
        <CardHeader>
          <div>
            <CardTitle className="flex items-center gap-2">
              <Clock aria-hidden className="size-4 text-fg-subtle" />
              Time per question
            </CardTitle>
            <CardDescription>Bar: time you spent. Tick: the time a well-prepared student would typically need.</CardDescription>
          </div>
        </CardHeader>
        <CardBody>
          <ol className="space-y-1.5">
            {a.questions.map((q) => {
              const o = OUTCOME[q.outcome];
              return (
                <li key={q.number} className="grid grid-cols-[2.5rem_1fr_7.5rem] items-center gap-3 text-[13px]">
                  <a href={`#q${q.number}`} className="flex items-center gap-1 font-medium tabular-nums hover:text-accent">
                    <o.icon aria-label={o.label} className={cn("size-3.5", o.cls)} />
                    {q.number}
                  </a>
                  <div className="relative h-3 rounded-[4px] bg-surface-2">
                    <div className="h-full rounded-r-[4px] bg-accent" style={{ width: `${(q.timeSpentMs / maxTime) * 100}%` }} />
                    <div aria-hidden className="absolute -top-0.5 h-4 w-0.5 rounded bg-fg" style={{ left: `${((q.estimatedSeconds * 1000) / maxTime) * 100}%` }} />
                  </div>
                  <span className="text-right text-fg-muted tabular-nums">
                    {formatDuration(q.timeSpentMs)} <span className="text-fg-subtle">/ {formatDuration(q.estimatedSeconds * 1000)}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </CardBody>
      </Card>

      <section aria-labelledby="review">
        <h2 id="review" className="mb-3 text-[15px] font-semibold">
          Question review
        </h2>
        <div className="space-y-3">
          {a.questions.map((q) => {
            const o = OUTCOME[q.outcome];
            const yours = new Set(q.yourAnswer?.split(", ") ?? []);
            return (
              <details key={q.number} id={`q${q.number}`} className="group scroll-mt-6 rounded-[14px] border border-border bg-surface shadow-card">
                <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 [&::-webkit-details-marker]:hidden">
                  <o.icon aria-hidden className={cn("size-5 shrink-0", o.cls)} />
                  <span className="font-medium tabular-nums">Q{q.number}</span>
                  <span className="min-w-0 flex-1 truncate text-sm text-fg-muted">{q.topicName}</span>
                  <Badge tone={q.marks > 0 ? "success" : q.marks < 0 ? "danger" : "neutral"}>{signed(q.marks)}</Badge>
                  <ChevronDown aria-hidden className="size-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-180" />
                </summary>
                <div className="space-y-4 border-t border-border px-5 py-5">
                  <Markdown>{q.stem}</Markdown>
                  {q.options.length > 0 && (
                    <ul className="grid gap-2">
                      {q.options.map((opt) => (
                        <li
                          key={opt.label}
                          className={cn(
                            "flex items-start gap-3 rounded-[10px] border px-3 py-2.5",
                            opt.isCorrect ? "border-success/40 bg-success-soft" : yours.has(opt.label) ? "border-danger/40 bg-danger-soft" : "border-border",
                          )}
                        >
                          <span className="font-mono text-xs leading-6">{opt.label}</span>
                          <span className="min-w-0 flex-1">
                            <InlineMarkdown>{opt.body}</InlineMarkdown>
                          </span>
                          {opt.isCorrect && <span className="shrink-0 text-xs font-medium text-success">Correct</span>}
                          {!opt.isCorrect && yours.has(opt.label) && <span className="shrink-0 text-xs font-medium text-danger">Your choice</span>}
                        </li>
                      ))}
                    </ul>
                  )}
                  <dl className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
                    <div>
                      <dt className="inline text-fg-muted">Your answer: </dt>
                      <dd className="inline font-medium">{q.yourAnswer ?? "—"}</dd>
                    </div>
                    <div>
                      <dt className="inline text-fg-muted">Correct answer: </dt>
                      <dd className="inline font-medium">{q.correctAnswer}</dd>
                    </div>
                    <div>
                      <dt className="inline text-fg-muted">Time: </dt>
                      <dd className="inline">{formatDuration(q.timeSpentMs)}</dd>
                    </div>
                    <div>
                      <dt className="inline text-fg-muted">Likely cause: </dt>
                      <dd className="inline">{MISTAKE_CATEGORY_LABEL[q.category]}</dd>
                    </div>
                  </dl>
                  {q.solutions.map((s, i) => (
                    <div key={i} className="rounded-[12px] bg-surface-2/60 px-4 py-3">
                      <p className="mb-1 text-xs font-semibold tracking-wide text-fg-subtle uppercase">{s.kind === "primary" ? "Solution" : "Another way"}</p>
                      <Markdown compact>{s.body}</Markdown>
                    </div>
                  ))}
                  {q.commonMistakes.length > 0 && (
                    <div>
                      <p className="mb-1 text-xs font-semibold tracking-wide text-fg-subtle uppercase">Common mistakes</p>
                      <ul className="list-disc space-y-1 pl-5 text-sm text-fg-muted">
                        {q.commonMistakes.map((m, i) => (
                          <li key={i}>
                            <InlineMarkdown>{m}</InlineMarkdown>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <Link href={`/doubts?questionId=${q.questionId}&topicId=${q.topicId}`} className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline">
                    <MessageCircleQuestion aria-hidden className="size-4" />
                    Discuss this question with the AI tutor
                  </Link>
                </div>
              </details>
            );
          })}
        </div>
      </section>
    </div>
  );
}
