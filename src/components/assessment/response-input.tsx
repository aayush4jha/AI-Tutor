"use client";

import { Check } from "lucide-react";
import { InlineMarkdown } from "@/components/content/markdown";
import { Input } from "@/components/ui/field";
import { cn } from "@/lib/cn";
import type { QuestionType, ResponseInput as Response } from "@/lib/content/question-schemas";

type Label = "A" | "B" | "C" | "D";

/**
 * Answer control for every question type. In review mode (`correctLabels` given) options show what was right.
 */
export function ResponseInput({
  type,
  options,
  unit,
  value,
  onChange,
  disabled,
  correctLabels,
  idPrefix,
}: {
  type: QuestionType;
  options: { label: string; body: string }[];
  unit?: string | null;
  value: Response | null;
  onChange: (value: Response | null) => void;
  disabled?: boolean;
  correctLabels?: string[];
  idPrefix: string;
}) {
  if (type === "numerical" || type === "integer") {
    const raw = value?.kind === "value" ? value.raw : "";
    return (
      <div className="max-w-xs">
        <label htmlFor={`${idPrefix}-value`} className="mb-1.5 block text-sm font-medium">
          Your answer {type === "integer" ? "(an integer)" : "(a number)"}
        </label>
        <div className="flex items-center gap-2">
          <Input
            id={`${idPrefix}-value`}
            inputMode="decimal"
            autoComplete="off"
            value={raw}
            disabled={disabled}
            onChange={(e) => {
              const next = e.target.value.replace(/[^0-9+\-.,]/g, "").slice(0, 32);
              onChange(next.trim() ? { kind: "value", raw: next } : null);
            }}
            className="font-mono"
            placeholder={type === "integer" ? "e.g. 45" : "e.g. 2.33"}
          />
          {unit && <span className="text-sm text-fg-muted">{unit}</span>}
        </div>
      </div>
    );
  }

  const multiple = type === "multiple_correct";
  const chosen = new Set(value?.kind === "options" ? value.labels : value?.kind === "option" ? [value.label] : []);
  const toggle = (label: Label) => {
    if (disabled) return;
    if (!multiple) return onChange({ kind: "option", label });
    const next = new Set(chosen);
    if (next.has(label)) next.delete(label);
    else next.add(label);
    onChange(next.size ? { kind: "options", labels: [...next].sort() as Label[] } : null);
  };
  return (
    <div role={multiple ? "group" : "radiogroup"} aria-label={multiple ? "Choose one or more options" : "Choose one option"} className="grid gap-2">
      {multiple && <p className="text-[13px] text-fg-muted">One or more options may be correct.</p>}
      {options.map((o) => {
        const label = o.label as Label;
        const isChosen = chosen.has(label);
        const review = correctLabels !== undefined;
        const isCorrect = correctLabels?.includes(label);
        return (
          <button
            key={label}
            type="button"
            role={multiple ? "checkbox" : "radio"}
            aria-checked={isChosen}
            disabled={disabled && !review}
            onClick={() => toggle(label)}
            className={cn(
              "flex items-start gap-3 rounded-[12px] border px-4 py-3 text-left transition-colors",
              !review && !isChosen && "border-border bg-surface hover:border-border-strong hover:bg-surface-2",
              !review && isChosen && "border-accent bg-accent-soft",
              review && isCorrect && "border-success/50 bg-success-soft",
              review && !isCorrect && isChosen && "border-danger/50 bg-danger-soft",
              review && !isCorrect && !isChosen && "border-border opacity-70",
              disabled && "cursor-default",
            )}
          >
            <span
              className={cn(
                "mt-0.5 grid size-6 shrink-0 place-items-center border font-mono text-xs",
                multiple ? "rounded-[6px]" : "rounded-full",
                isChosen ? "border-accent bg-accent text-white dark:text-[#0e1014]" : "border-border-strong bg-surface",
              )}
            >
              {isChosen && multiple ? <Check aria-hidden className="size-3.5" /> : label}
            </span>
            <span className="min-w-0 flex-1 pt-px">
              <InlineMarkdown>{o.body}</InlineMarkdown>
            </span>
            {review && (isCorrect || isChosen) && (
              <span className={cn("shrink-0 text-xs font-medium", isCorrect ? "text-success" : "text-danger")}>
                {isCorrect ? "Correct" : "Your choice"}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
