"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { type ReactNode, useState } from "react";
import { lessonCheckAction } from "@/app/(app)/learn/actions";
import { cn } from "@/lib/cn";

/** A low-stakes knowledge check inside a lesson: instant feedback, recorded as activity (not as mastery evidence). */
export function CheckQuestion({
  itemId,
  sectionId,
  options,
  correctOptionId,
  explanation,
}: {
  itemId: string;
  sectionId: string;
  options: { id: string; content: ReactNode }[];
  correctOptionId: string;
  explanation: ReactNode;
}) {
  const [chosen, setChosen] = useState<string | null>(null);
  const answered = chosen !== null;
  const correct = chosen === correctOptionId;
  const choose = (id: string) => {
    if (answered) return;
    setChosen(id);
    void lessonCheckAction(itemId, sectionId, id === correctOptionId);
  };
  return (
    <div>
      <div role="radiogroup" aria-label="Answer options" className="grid gap-2">
        {options.map((o) => {
          const isChosen = chosen === o.id;
          const isCorrect = o.id === correctOptionId;
          return (
            <button
              key={o.id}
              type="button"
              role="radio"
              aria-checked={isChosen}
              disabled={answered && !isChosen && !isCorrect}
              onClick={() => choose(o.id)}
              className={cn(
                "flex items-start gap-3 rounded-[12px] border px-4 py-3 text-left transition-colors",
                !answered && "border-border bg-surface hover:border-border-strong hover:bg-surface-2",
                answered && isCorrect && "border-success/40 bg-success-soft",
                answered && isChosen && !isCorrect && "border-danger/40 bg-danger-soft",
                answered && !isChosen && !isCorrect && "border-border opacity-60",
              )}
            >
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-border-strong bg-surface font-mono text-xs">{o.id}</span>
              <span className="min-w-0 flex-1">{o.content}</span>
              {answered && isCorrect && <CheckCircle2 aria-label="Correct answer" className="mt-0.5 size-5 shrink-0 text-success" />}
              {answered && isChosen && !isCorrect && <XCircle aria-label="Your answer" className="mt-0.5 size-5 shrink-0 text-danger" />}
            </button>
          );
        })}
      </div>
      {answered && (
        <div role="status" className={cn("mt-4 rounded-[12px] px-4 py-3", correct ? "bg-success-soft" : "bg-surface-2")}>
          <p className={cn("mb-1 text-sm font-semibold", correct ? "text-success" : "text-fg")}>{correct ? "Correct." : `Not quite — the answer is ${correctOptionId}.`}</p>
          {explanation}
        </div>
      )}
    </div>
  );
}
