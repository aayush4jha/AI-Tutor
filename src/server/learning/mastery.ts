import type { MasteryLevel } from "@/lib/learning/mastery-labels";
import { betaQuantile } from "@/lib/stats/beta";

export type { MasteryLevel } from "@/lib/learning/mastery-labels";
export { MASTERY_LEVEL_LABEL } from "@/lib/learning/mastery-labels";

export type Evidence = {
  outcome: "correct" | "partially_correct" | "incorrect";
  difficulty: number;
  source: "practice" | "test";
  hintsUsed: number;
  at: Date;
};

export type MasteryEstimate = {
  level: MasteryLevel;
  /** Posterior mean probability of solving a typical question on the topic. */
  estimate: number;
  /** 80% credible interval. */
  intervalLow: number;
  intervalHigh: number;
  evidenceCount: number;
  correctCount: number;
  lastEvidenceAt: Date | null;
};

/**
 * Transparent mastery model (documented to students on the Progress page).
 *
 * - Uses the 20 most recent graded answers on the topic from practice and timed tests. Lesson reading and
 *   watch time are deliberately NOT evidence.
 * - Credit: correct = 1, partially correct = 0.5, correct after using hints = 0.75, incorrect = 0.
 * - Weight: newer answers count more (×0.93 per step back); timed-test answers count 1.25×.
 * - Estimate: Beta(1 + Σw·credit, 1 + Σw·(1 − credit)) posterior; we report its mean and 80% interval.
 */
export const MASTERY_RULES = {
  window: 20,
  recencyDecay: 0.93,
  testWeight: 1.25,
  minEvidence: 4,
  developingAt: 0.5,
  proficient: { estimate: 0.75, minEvidence: 6, minHardCorrect: 1, hardDifficulty: 3 },
  mastered: { estimate: 0.85, intervalLow: 0.65, minEvidence: 8, minHardCorrect: 2, hardDifficulty: 3, minTestCorrect: 1 },
} as const;

function creditOf(e: Evidence): number {
  if (e.outcome === "incorrect") return 0;
  if (e.outcome === "partially_correct") return 0.5;
  return e.hintsUsed > 0 ? 0.75 : 1;
}

export function computeMastery(allEvidence: Evidence[]): MasteryEstimate {
  const evidence = [...allEvidence].sort((a, b) => b.at.getTime() - a.at.getTime()).slice(0, MASTERY_RULES.window);
  if (evidence.length === 0) {
    return { level: "not_started", estimate: 0, intervalLow: 0, intervalHigh: 1, evidenceCount: 0, correctCount: 0, lastEvidenceAt: null };
  }
  let alpha = 1;
  let beta = 1;
  evidence.forEach((e, rank) => {
    const weight = MASTERY_RULES.recencyDecay ** rank * (e.source === "test" ? MASTERY_RULES.testWeight : 1);
    const credit = creditOf(e);
    alpha += weight * credit;
    beta += weight * (1 - credit);
  });
  const estimate = alpha / (alpha + beta);
  const intervalLow = betaQuantile(0.1, alpha, beta);
  const intervalHigh = betaQuantile(0.9, alpha, beta);
  const correct = evidence.filter((e) => e.outcome === "correct");
  const hardCorrect = (d: number) => correct.filter((e) => e.difficulty >= d).length;
  const n = evidence.length;

  let level: MasteryLevel;
  const { proficient, mastered } = MASTERY_RULES;
  if (n < MASTERY_RULES.minEvidence) level = "insufficient_evidence";
  else if (estimate < MASTERY_RULES.developingAt) level = "needs_work";
  else if (
    estimate >= mastered.estimate &&
    intervalLow >= mastered.intervalLow &&
    n >= mastered.minEvidence &&
    hardCorrect(mastered.hardDifficulty) >= mastered.minHardCorrect &&
    correct.filter((e) => e.source === "test").length >= mastered.minTestCorrect
  )
    level = "mastered";
  else if (
    estimate >= proficient.estimate &&
    n >= proficient.minEvidence &&
    hardCorrect(proficient.hardDifficulty) >= proficient.minHardCorrect
  )
    level = "proficient";
  else level = "developing";

  return {
    level,
    estimate,
    intervalLow,
    intervalHigh,
    evidenceCount: n,
    correctCount: correct.length,
    lastEvidenceAt: evidence[0]!.at,
  };
}
