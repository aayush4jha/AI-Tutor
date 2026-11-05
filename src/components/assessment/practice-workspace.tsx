"use client";

import { ArrowRight, CheckCircle2, CircleAlert, Lightbulb, MessageCircleQuestion, XCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { revealHintAction, submitPracticeAction } from "@/app/(app)/learn/actions";
import { MasteryBadge } from "@/components/content/mastery-badge";
import { Markdown } from "@/components/content/markdown";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Callout } from "@/components/ui/callout";
import { IntervalBar } from "@/components/ui/meter";
import { cn } from "@/lib/cn";
import type { QuestionType, ResponseInput as Response } from "@/lib/content/question-schemas";
import type { MasteryLevel } from "@/lib/learning/mastery-labels";
import { ResponseInput } from "./response-input";

type Result = {
  outcome: "correct" | "partially_correct" | "incorrect" | "unattempted";
  detail: string | null;
  correctAnswer: string;
  correctLabels: string[];
  solutions: { kind: string; body: string }[];
  commonMistakes: string[];
  mastery: { level: MasteryLevel; estimate: number; intervalLow: number; intervalHigh: number; evidenceCount: number };
};

export type PracticeQuestionView = {
  questionId: string;
  type: QuestionType;
  stem: string;
  difficulty: number;
  estimatedSeconds: number;
  exams: string[];
  unit: string | null;
  options: { label: string; body: string }[];
  hintCount: number;
};

const OUTCOME = {
  correct: { title: "Correct", icon: CheckCircle2, className: "border-success/30 bg-success-soft text-success" },
  partially_correct: { title: "Partially correct", icon: CircleAlert, className: "border-warning/30 bg-warning-soft text-warning" },
  incorrect: { title: "Not correct", icon: XCircle, className: "border-danger/30 bg-danger-soft text-danger" },
  unattempted: { title: "", icon: CircleAlert, className: "" },
};

const pct = (x: number) => `${Math.round(x * 100)}%`;

export function PracticeWorkspace({
  topicId,
  question,
  number,
  total,
  nextHref,
}: {
  topicId: string;
  question: PracticeQuestionView;
  number: number;
  total: number;
  nextHref: string | null;
}) {
  const [response, setResponse] = useState<Response | null>(null);
  const [hints, setHints] = useState<string[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);

  const showHint = () =>
    startTransition(async () => {
      const r = await revealHintAction(topicId, question.questionId, hints.length);
      if (r.ok) setHints((h) => [...h, r.data.hint]);
      else setError(r.error);
    });

  const submit = () =>
    startTransition(async () => {
      if (!response) return;
      const r = await submitPracticeAction({
        topicId,
        questionId: question.questionId,
        response,
        timeSpentMs: Date.now() - started.current,
        hintsUsed: hints.length,
      });
      if (r.ok) {
        setResult(r.data as Result);
        setError(null);
      } else setError(r.error);
    });

  const outcome = result ? OUTCOME[result.outcome] : null;
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-[13px] text-fg-muted">
        <span className="font-medium text-fg">
          Question {number} of {total}
        </span>
        <span aria-hidden>·</span>
        <span>Difficulty {question.difficulty}/5</span>
        <span aria-hidden>·</span>
        <span>About {Math.round(question.estimatedSeconds / 60) || 1} min</span>
        {question.exams.length === 1 && question.exams[0] === "jee_advanced" && <Badge tone="outline">JEE Advanced style</Badge>}
      </div>

      <div className="rounded-[16px] border border-border bg-surface p-5 shadow-card sm:p-6">
        <Markdown>{question.stem}</Markdown>
        <div className="mt-5">
          <ResponseInput
            idPrefix={`q-${question.questionId}`}
            type={question.type}
            options={question.options}
            unit={question.unit}
            value={response}
            onChange={setResponse}
            disabled={!!result}
            correctLabels={result ? result.correctLabels : undefined}
          />
        </div>

        {hints.length > 0 && (
          <ol className="mt-5 space-y-2">
            {hints.map((h, i) => (
              <li key={i} className="flex gap-3 rounded-[12px] bg-warning-soft px-4 py-3">
                <Lightbulb aria-hidden className="mt-1 size-4 shrink-0 text-warning" />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-warning">Hint {i + 1}</p>
                  <Markdown compact>{h}</Markdown>
                </div>
              </li>
            ))}
          </ol>
        )}

        {error && <Callout tone="danger" title={error} className="mt-4" />}

        {!result && (
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-5">
            <Button onClick={submit} disabled={!response || pending}>
              {pending ? "Checking…" : "Check answer"}
            </Button>
            {hints.length < question.hintCount && (
              <Button variant="ghost" onClick={showHint} disabled={pending}>
                <Lightbulb aria-hidden className="size-4" />
                {hints.length === 0 ? "I'm stuck — show a hint" : "Another hint"}
              </Button>
            )}
            <span className="ml-auto text-xs text-fg-subtle">Hints reduce the credit this answer gives your mastery estimate a little.</span>
          </div>
        )}
      </div>

      {result && outcome && (
        <div className="space-y-5" aria-live="polite">
          <div className={cn("flex items-start gap-3 rounded-[14px] border px-5 py-4", outcome.className)}>
            <outcome.icon aria-hidden className="mt-0.5 size-5 shrink-0" />
            <div className="text-fg">
              <p className="font-semibold">{outcome.title}</p>
              <p className="text-sm text-fg-muted">
                {result.detail ?? `Correct answer: ${result.correctAnswer}`}
                {result.detail && ` Correct answer: ${result.correctAnswer}.`}
              </p>
            </div>
          </div>

          <div className="rounded-[16px] border border-border bg-surface p-5 shadow-card sm:p-6">
            {result.solutions.map((s, i) => (
              <div key={i} className={cn(i > 0 && "mt-6 border-t border-border pt-5")}>
                <p className="mb-2 text-xs font-semibold tracking-wide text-fg-subtle uppercase">{s.kind === "primary" ? "Solution" : "Another way"}</p>
                <Markdown>{s.body}</Markdown>
              </div>
            ))}
            {result.commonMistakes.length > 0 && (
              <div className="mt-6 border-t border-border pt-5">
                <p className="mb-2 text-xs font-semibold tracking-wide text-fg-subtle uppercase">Common mistakes</p>
                <ul className="space-y-2">
                  {result.commonMistakes.map((m, i) => (
                    <li key={i} className="flex gap-2 text-sm">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-fg-subtle" />
                      <Markdown compact className="text-sm text-fg-muted">{m}</Markdown>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="rounded-[16px] border border-border bg-surface p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium">Your mastery of this topic</p>
              <MasteryBadge level={result.mastery.level} />
            </div>
            {result.mastery.evidenceCount >= 1 && (
              <>
                <IntervalBar
                  estimate={result.mastery.estimate}
                  low={result.mastery.intervalLow}
                  high={result.mastery.intervalHigh}
                  label={`Estimated ${pct(result.mastery.estimate)}, likely between ${pct(result.mastery.intervalLow)} and ${pct(result.mastery.intervalHigh)}`}
                />
                <p className="mt-2 text-[13px] text-fg-muted">
                  Estimated {pct(result.mastery.estimate)}, likely between {pct(result.mastery.intervalLow)} and {pct(result.mastery.intervalHigh)} — based on{" "}
                  {result.mastery.evidenceCount} answer{result.mastery.evidenceCount === 1 ? "" : "s"}.{" "}
                  <Link href="/progress#method" className="text-accent hover:underline">
                    How this is calculated
                  </Link>
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {nextHref ? (
              <ButtonLink href={nextHref}>
                Next question
                <ArrowRight aria-hidden className="size-4" />
              </ButtonLink>
            ) : (
              <ButtonLink href="?">Back to the question list</ButtonLink>
            )}
            <ButtonLink href={`/doubts?questionId=${question.questionId}&topicId=${topicId}`} variant="secondary">
              <MessageCircleQuestion aria-hidden className="size-4" />
              Ask the AI tutor about this
            </ButtonLink>
          </div>
        </div>
      )}
    </div>
  );
}
