import type { MarkingScheme, QuestionResponse } from "@/server/db/schema";
import { invalid } from "@/server/platform/errors";
import type { QuestionType, ResponseInput } from "@/lib/content/question-schemas";

export type AnswerKey =
  | { type: "single_correct"; correct: string }
  | { type: "multiple_correct"; correct: readonly string[] }
  | { type: "numerical"; value: number; tolerance: number }
  | { type: "integer"; value: number };

export type Outcome = "correct" | "partially_correct" | "incorrect" | "unattempted";

const NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/;

export function parseNumber(raw: string): number | null {
  const cleaned = raw.trim().replace(/,/g, "");
  if (!NUMBER_PATTERN.test(cleaned)) return null;
  const value = Number(cleaned);
  return Number.isFinite(value) ? value : null;
}

/** Validates a browser response against the question type and returns its canonical stored form. */
export function normalizeResponse(input: ResponseInput, type: QuestionType): QuestionResponse {
  switch (type) {
    case "single_correct":
      if (input.kind !== "option") throw invalid("Choose one option.");
      return { kind: "option", label: input.label };
    case "multiple_correct": {
      if (input.kind !== "options") throw invalid("Choose one or more options.");
      const labels = [...new Set(input.labels)].sort();
      return { kind: "options", labels };
    }
    case "numerical":
    case "integer": {
      if (input.kind !== "value") throw invalid("Enter a numerical answer.");
      const value = parseNumber(input.raw);
      if (value === null) throw invalid("Enter a number such as 12, -3.5 or 0.25.");
      return { kind: "value", raw: input.raw.trim(), value };
    }
  }
}

export type Evaluation = { outcome: Outcome; correctChosen?: number; correctTotal?: number };

export function evaluate(key: AnswerKey, response: QuestionResponse | null | undefined): Evaluation {
  if (!response) return { outcome: "unattempted" };
  switch (key.type) {
    case "single_correct":
      if (response.kind !== "option") return { outcome: "incorrect" };
      return { outcome: response.label === key.correct ? "correct" : "incorrect" };
    case "multiple_correct": {
      if (response.kind !== "options" || response.labels.length === 0) return { outcome: "unattempted" };
      const correct = new Set(key.correct);
      const chosen = new Set(response.labels);
      const wrongChosen = [...chosen].some((l) => !correct.has(l));
      const correctChosen = [...chosen].filter((l) => correct.has(l)).length;
      if (wrongChosen) return { outcome: "incorrect", correctChosen, correctTotal: correct.size };
      if (correctChosen === correct.size) return { outcome: "correct", correctChosen, correctTotal: correct.size };
      return { outcome: "partially_correct", correctChosen, correctTotal: correct.size };
    }
    case "numerical":
      if (response.kind !== "value") return { outcome: "incorrect" };
      // A tiny epsilon absorbs binary floating-point error at the tolerance boundary.
      return { outcome: Math.abs(response.value - key.value) <= key.tolerance + 1e-9 ? "correct" : "incorrect" };
    case "integer":
      if (response.kind !== "value") return { outcome: "incorrect" };
      return { outcome: response.value === key.value ? "correct" : "incorrect" };
  }
}

/**
 * Marks under a section's scheme. JEE Advanced partial marking (multiple correct): when only correct options are
 * chosen but not all of them, award one mark per correct option chosen (+3 / +2 / +1 per the official rules).
 */
export function marksFor(evaluation: Evaluation, scheme: MarkingScheme): { outcome: Outcome; marks: number } {
  switch (evaluation.outcome) {
    case "correct":
      return { outcome: "correct", marks: scheme.correct };
    case "unattempted":
      return { outcome: "unattempted", marks: scheme.unattempted };
    case "incorrect":
      return { outcome: "incorrect", marks: scheme.incorrect };
    case "partially_correct":
      if (scheme.partial === "jee_advanced_multi") {
        return { outcome: "partially_correct", marks: Math.min(evaluation.correctChosen ?? 0, scheme.correct - 1) };
      }
      return { outcome: "incorrect", marks: scheme.incorrect };
  }
}

/** Credit used as mastery evidence: full, half for partial, none for wrong. */
export function creditFor(outcome: Exclude<Outcome, "unattempted">): number {
  return outcome === "correct" ? 1 : outcome === "partially_correct" ? 0.5 : 0;
}
