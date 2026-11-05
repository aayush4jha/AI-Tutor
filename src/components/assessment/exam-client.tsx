"use client";

import { AlertTriangle, Bookmark, Check, ChevronLeft, ChevronRight, CloudOff, Eraser, Loader2, Timer } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { saveResponseAction, submitAttemptAction } from "@/app/exam/actions";
import { Dialog } from "@/components/client/confirm-dialog";
import { Markdown } from "@/components/content/markdown";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { QuestionType, ResponseInput as Response } from "@/lib/content/question-schemas";
import { formatClock } from "@/lib/format";
import { describeMarking } from "./marking";
import { ResponseInput } from "./response-input";

type MarkingScheme = { correct: number; incorrect: number; unattempted: number; partial: "none" | "jee_advanced_multi" };
type StoredResponse = { kind: "option"; label: string } | { kind: "options"; labels: string[] } | { kind: "value"; raw: string; value: number };

export type ExamData = {
  attempt: { id: string; deadlineAt: string; startedAt: string };
  serverNow: string;
  test: { id: string; title: string };
  sections: { id: string; title: string; marking: MarkingScheme }[];
  questions: {
    id: string;
    number: number;
    sectionId: string;
    type: QuestionType;
    stem: string;
    unit: string | null;
    options: { label: string; body: string }[];
    response: StoredResponse | null;
    markedForReview: boolean;
    visited: boolean;
    timeSpentMs: number;
  }[];
};

type QState = { response: Response | null; marked: boolean; visited: boolean };
type Pending = { response: Response | null; marked: boolean; timeDeltaMs: number };
type SaveStatus = "idle" | "saving" | "saved" | "offline" | "error";

function toInput(r: StoredResponse | null): Response | null {
  if (!r) return null;
  if (r.kind === "option") return { kind: "option", label: r.label as "A" };
  if (r.kind === "options") return { kind: "options", labels: r.labels as "A"[] };
  return { kind: "value", raw: r.raw };
}

type PaletteStatus = "not_visited" | "not_answered" | "answered" | "marked" | "answered_marked";
const STATUS_LABEL: Record<PaletteStatus, string> = {
  not_visited: "Not visited",
  not_answered: "Not answered",
  answered: "Answered",
  marked: "Marked for review",
  answered_marked: "Answered & marked (will be evaluated)",
};
const STATUS_CLASS: Record<PaletteStatus, string> = {
  not_visited: "border-border-strong bg-surface text-fg-muted",
  not_answered: "border-danger/50 bg-danger-soft text-danger",
  answered: "border-success/50 bg-success text-white dark:text-[#0e1014]",
  marked: "border-accent/50 bg-accent-soft text-accent",
  answered_marked: "border-accent bg-accent text-white dark:text-[#0e1014]",
};

function statusOf(q: QState): PaletteStatus {
  if (!q.visited) return "not_visited";
  if (q.marked) return q.response ? "answered_marked" : "marked";
  return q.response ? "answered" : "not_answered";
}

export function ExamClient({ data }: { data: ExamData }) {
  const router = useRouter();
  const analysisHref = `/tests/attempts/${data.attempt.id}`;
  const deadline = useMemo(() => new Date(data.attempt.deadlineAt).getTime(), [data.attempt.deadlineAt]);
  // Server time minus client time when the page loaded: the countdown follows the server's clock.
  const [offset] = useState(() => new Date(data.serverNow).getTime() - Date.now());

  const firstUnvisited = data.questions.findIndex((q) => !q.visited);
  const [index, setIndex] = useState(firstUnvisited === -1 ? 0 : firstUnvisited);
  const [state, setState] = useState<Record<string, QState>>(() =>
    Object.fromEntries(data.questions.map((q) => [q.id, { response: toInput(q.response), marked: q.markedForReview, visited: q.visited }])),
  );
  // Mirrors `state` synchronously so event handlers and the save queue never read a stale answer.
  const stateRef = useRef(state);
  const updateQ = useCallback((id: string, patch: Partial<QState>) => {
    const next = { ...stateRef.current, [id]: { ...stateRef.current[id]!, ...patch } };
    stateRef.current = next;
    setState(next);
  }, []);
  const [now, setNow] = useState(() => Date.now() + offset);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const pending = useRef(new Map<string, Pending>());
  const flushing = useRef(false);
  const flushTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enteredAt = useRef(0);
  const finishedRef = useRef(false);

  const finish = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    router.replace(analysisHref);
    router.refresh();
  }, [router, analysisHref]);

  const flush = useCallback(async (): Promise<boolean> => {
    if (flushTimer.current) clearTimeout(flushTimer.current);
    if (flushing.current) return false;
    flushing.current = true;
    setSaveStatus("saving");
    let ok = true;
    try {
      while (pending.current.size > 0) {
        const [questionId, payload] = pending.current.entries().next().value as [string, Pending];
        pending.current.delete(questionId);
        try {
          const result = await saveResponseAction(data.attempt.id, {
            testQuestionId: questionId,
            response: payload.response,
            markedForReview: payload.marked,
            timeDeltaMs: Math.round(payload.timeDeltaMs),
          });
          if (!result.ok) {
            if (result.details?.finished) {
              finish();
              return false;
            }
            setError(result.error);
            ok = false;
          }
        } catch {
          // Network failure: put the payload back (merging with anything newer) and retry shortly.
          const newer = pending.current.get(questionId);
          pending.current.set(questionId, newer ? { ...newer, timeDeltaMs: newer.timeDeltaMs + payload.timeDeltaMs } : payload);
          setSaveStatus("offline");
          flushTimer.current = setTimeout(() => void flush(), 4000);
          return false;
        }
      }
      setSaveStatus(ok ? "saved" : "error");
      return ok;
    } finally {
      flushing.current = false;
    }
  }, [data.attempt.id, finish]);

  const queue = useCallback(
    (questionId: string, patch: Partial<Pending>, delay = 500) => {
      const current = stateRef.current[questionId]!;
      const existing = pending.current.get(questionId);
      pending.current.set(questionId, {
        response: "response" in patch ? patch.response! : (existing?.response ?? current.response),
        marked: patch.marked ?? existing?.marked ?? current.marked,
        timeDeltaMs: (existing?.timeDeltaMs ?? 0) + (patch.timeDeltaMs ?? 0),
      });
      setSaveStatus((status) => (status === "offline" ? status : "saving"));
      if (flushTimer.current) clearTimeout(flushTimer.current);
      flushTimer.current = setTimeout(() => void flush(), delay);
    },
    [flush],
  );

  const current = data.questions[index]!;
  const currentState = state[current.id]!;

  /** Time on the current question since it was opened (or since the last accounting). */
  const takeTime = () => {
    const t = Date.now();
    const delta = t - enteredAt.current;
    enteredAt.current = t;
    return delta;
  };

  const goTo = (next: number) => {
    if (next < 0 || next >= data.questions.length) return;
    queue(current.id, { timeDeltaMs: takeTime() }, 100);
    const target = data.questions[next]!;
    if (!stateRef.current[target.id]!.visited) {
      updateQ(target.id, { visited: true });
      queue(target.id, {}, 100);
    }
    setIndex(next);
  };

  // Mark the first question visited on load.
  useEffect(() => {
    const q = data.questions[index]!;
    if (!stateRef.current[q.id]!.visited) {
      updateQ(q.id, { visited: true });
      queue(q.id, {}, 100);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Clock tick, periodic time accounting, and auto-submit at the deadline.
  useEffect(() => {
    if (enteredAt.current === 0) enteredAt.current = Date.now();
    const tick = setInterval(() => setNow(Date.now() + offset), 500);
    const account = setInterval(() => queue(data.questions[index]!.id, { timeDeltaMs: takeTime() }, 0), 30_000);
    return () => {
      clearInterval(tick);
      clearInterval(account);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, offset]);

  const remaining = deadline - now;
  const submit = useCallback(async () => {
    if (submitting) return;
    setSubmitting(true);
    queue(data.questions[index]!.id, { timeDeltaMs: takeTime() }, 0);
    await flush();
    try {
      const result = await submitAttemptAction(data.attempt.id);
      if (!result.ok) {
        setError(result.error);
        setSubmitting(false);
        return;
      }
      finish();
    } catch {
      setError("Couldn't reach the server. Your answers are saved — check your connection and try again.");
      setSubmitting(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitting, flush, finish, data.attempt.id, index]);

  useEffect(() => {
    if (remaining <= 0 && !finishedRef.current && !submitting) void submit();
  }, [remaining, submit, submitting]);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (pending.current.size > 0) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const setResponse = (response: Response | null) => {
    updateQ(current.id, { response });
    queue(current.id, { response }, response?.kind === "value" ? 700 : 250);
  };
  const toggleMark = (andNext: boolean) => {
    const marked = andNext ? true : !currentState.marked;
    updateQ(current.id, { marked });
    queue(current.id, { marked }, 200);
    if (andNext) goTo(Math.min(index + 1, data.questions.length - 1));
  };

  const counts = useMemo(() => {
    const c: Record<PaletteStatus, number> = { not_visited: 0, not_answered: 0, answered: 0, marked: 0, answered_marked: 0 };
    for (const q of data.questions) c[statusOf(state[q.id]!)] += 1;
    return c;
  }, [state, data.questions]);

  const section = data.sections.find((s) => s.id === current.sectionId)!;
  const low = remaining < 5 * 60_000;

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-30 border-b border-border bg-surface/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-[1400px] items-center gap-4 px-4">
          <h1 className="min-w-0 flex-1 truncate text-sm font-semibold sm:text-base">{data.test.title}</h1>
          <SaveIndicator status={saveStatus} />
          <div
            role="timer"
            aria-live="off"
            aria-label={`Time remaining ${formatClock(remaining)}`}
            className={cn(
              "flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 font-mono text-[15px] font-semibold tabular-nums",
              low ? "bg-danger-soft text-danger" : "bg-surface-2 text-fg",
            )}
          >
            <Timer aria-hidden className="size-4" />
            {formatClock(remaining)}
          </div>
          <Button size="sm" onClick={() => setConfirming(true)} disabled={submitting}>
            Submit
          </Button>
        </div>
      </header>

      {error && (
        <div role="alert" className="border-b border-danger/30 bg-danger-soft px-4 py-2 text-center text-sm text-danger">
          {error}
        </div>
      )}

      <div className="mx-auto grid grid-cols-1 w-full max-w-[1400px] flex-1 gap-6 px-4 py-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <main className="min-w-0">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
            <p className="text-sm font-semibold">
              Question {current.number} <span className="font-normal text-fg-muted">of {data.questions.length}</span>
            </p>
            <p className="text-[13px] text-fg-muted">
              {section.title} · {describeMarking(section.marking)}
            </p>
          </div>
          <div className="rounded-[16px] border border-border bg-surface p-5 shadow-card sm:p-7">
            <Markdown>{current.stem}</Markdown>
            <div className="mt-6">
              <ResponseInput
                key={current.id}
                idPrefix={`exam-${current.id}`}
                type={current.type}
                options={current.options}
                unit={current.unit}
                value={currentState.response}
                onChange={setResponse}
              />
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <Button variant="secondary" onClick={() => goTo(index - 1)} disabled={index === 0}>
              <ChevronLeft aria-hidden className="size-4" />
              Previous
            </Button>
            <Button variant="ghost" onClick={() => setResponse(null)} disabled={!currentState.response}>
              <Eraser aria-hidden className="size-4" />
              Clear response
            </Button>
            <Button variant="secondary" onClick={() => toggleMark(true)}>
              <Bookmark aria-hidden className="size-4" />
              Mark for review &amp; next
            </Button>
            <Button className="ml-auto" onClick={() => (index === data.questions.length - 1 ? setConfirming(true) : goTo(index + 1))}>
              {index === data.questions.length - 1 ? "Save & finish" : "Save & next"}
              <ChevronRight aria-hidden className="size-4" />
            </Button>
          </div>
        </main>

        <aside aria-label="Question palette" className="h-fit rounded-[16px] border border-border bg-surface p-4 shadow-card lg:sticky lg:top-20">
          {data.sections.map((s) => (
            <div key={s.id} className="mb-4 last:mb-0">
              <p className="mb-2 text-xs font-semibold text-fg-muted">{s.title}</p>
              <ol className="grid grid-cols-6 gap-1.5 sm:grid-cols-10 lg:grid-cols-5">
                {data.questions
                  .filter((q) => q.sectionId === s.id)
                  .map((q) => {
                    const st = statusOf(state[q.id]!);
                    const i = data.questions.indexOf(q);
                    return (
                      <li key={q.id}>
                        <button
                          type="button"
                          onClick={() => goTo(i)}
                          aria-current={i === index ? "true" : undefined}
                          aria-label={`Question ${q.number}: ${STATUS_LABEL[st]}`}
                          className={cn(
                            "relative grid h-9 w-full place-items-center rounded-[8px] border text-[13px] font-semibold tabular-nums",
                            STATUS_CLASS[st],
                            i === index && "ring-2 ring-fg ring-offset-2 ring-offset-surface",
                          )}
                        >
                          {q.number}
                          {st === "answered_marked" && <Check aria-hidden className="absolute -right-1 -bottom-1 size-3.5 rounded-full bg-success p-0.5 text-white" />}
                        </button>
                      </li>
                    );
                  })}
              </ol>
            </div>
          ))}
          <ul className="mt-4 space-y-1.5 border-t border-border pt-3 text-[12px] text-fg-muted">
            {(Object.keys(STATUS_LABEL) as PaletteStatus[]).map((k) => (
              <li key={k} className="flex items-center gap-2">
                <span aria-hidden className={cn("size-3.5 rounded-[4px] border", STATUS_CLASS[k])} />
                <span className="flex-1">{STATUS_LABEL[k]}</span>
                <span className="font-medium text-fg tabular-nums">{counts[k]}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Submit the test?"
        description="Once submitted, you can't change your answers. Questions marked for review that have an answer will be evaluated."
      >
        <dl className="mb-5 grid grid-cols-2 gap-3 text-sm">
          {[
            ["Answered", counts.answered + counts.answered_marked],
            ["Not answered", counts.not_answered + counts.not_visited + counts.marked],
            ["Marked for review", counts.marked + counts.answered_marked],
            ["Time left", formatClock(remaining)],
          ].map(([label, value]) => (
            <div key={label as string} className="rounded-[10px] bg-surface-2 px-3 py-2">
              <dt className="text-[12px] text-fg-muted">{label}</dt>
              <dd className="text-lg font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setConfirming(false)} disabled={submitting}>
            Keep working
          </Button>
          <Button onClick={() => void submit()} disabled={submitting}>
            {submitting && <Loader2 aria-hidden className="size-4 animate-spin" />}
            {submitting ? "Submitting…" : "Submit now"}
          </Button>
        </div>
      </Dialog>

      {remaining <= 0 && (
        <div role="alert" className="fixed inset-0 z-50 grid place-items-center bg-black/40 backdrop-blur-sm">
          <div className="rounded-[16px] bg-surface p-6 text-center shadow-pop">
            <AlertTriangle aria-hidden className="mx-auto mb-2 size-8 text-warning" />
            <p className="font-semibold">Time is up</p>
            <p className="mt-1 text-sm text-fg-muted">Submitting your saved answers…</p>
          </div>
        </div>
      )}
    </div>
  );
}

function SaveIndicator({ status }: { status: SaveStatus }) {
  if (status === "idle") return null;
  const content = {
    saving: { icon: <Loader2 aria-hidden className="size-3.5 animate-spin" />, text: "Saving…", cls: "text-fg-subtle" },
    saved: { icon: <Check aria-hidden className="size-3.5" />, text: "All answers saved", cls: "text-fg-subtle" },
    offline: { icon: <CloudOff aria-hidden className="size-3.5" />, text: "Offline — retrying", cls: "text-warning" },
    error: { icon: <AlertTriangle aria-hidden className="size-3.5" />, text: "Some answers didn't save", cls: "text-danger" },
  }[status];
  return (
    <span role="status" className={cn("hidden items-center gap-1.5 text-[13px] sm:flex", content.cls)}>
      {content.icon}
      {content.text}
    </span>
  );
}
