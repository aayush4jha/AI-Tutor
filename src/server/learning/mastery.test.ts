import { describe, expect, it } from "vitest";
import { betaCdf, betaQuantile } from "@/lib/stats/beta";
import { computeMastery, type Evidence } from "./mastery";

const at = (minutesAgo: number) => new Date(Date.UTC(2026, 9, 28, 12, 0) - minutesAgo * 60_000);
const ev = (outcome: Evidence["outcome"], i: number, extra: Partial<Evidence> = {}): Evidence => ({
  outcome,
  difficulty: 2,
  source: "practice",
  hintsUsed: 0,
  at: at(i),
  ...extra,
});

describe("beta distribution", () => {
  it("matches closed forms", () => {
    expect(betaCdf(0.3, 1, 1)).toBeCloseTo(0.3, 10);
    expect(betaCdf(0.5, 2, 2)).toBeCloseTo(0.5, 10);
    expect(betaCdf(0.5, 1, 2)).toBeCloseTo(0.75, 10); // 1 − (1 − x)²
    expect(betaQuantile(0.1, 1, 1)).toBeCloseTo(0.1, 8);
    expect(betaQuantile(0.9, 3, 1)).toBeCloseTo(0.9 ** (1 / 3), 8); // CDF = x³
  });
  it("quantile inverts the CDF", () => {
    for (const [a, b] of [[2.5, 7.1], [12, 3], [1.2, 1.2]] as const) {
      for (const p of [0.1, 0.5, 0.9]) expect(betaCdf(betaQuantile(p, a, b), a, b)).toBeCloseTo(p, 8);
    }
  });
});

describe("computeMastery", () => {
  it("has no level without evidence", () => {
    expect(computeMastery([])).toMatchObject({ level: "not_started", evidenceCount: 0 });
  });

  it("refuses to judge on fewer than four answers, even if all are correct", () => {
    const m = computeMastery([ev("correct", 1), ev("correct", 2), ev("correct", 3)]);
    expect(m.level).toBe("insufficient_evidence");
    expect(m.intervalHigh - m.intervalLow).toBeGreaterThan(0.3); // honest uncertainty
  });

  it("flags a topic that is mostly answered wrongly", () => {
    const m = computeMastery([ev("incorrect", 1), ev("incorrect", 2), ev("correct", 3), ev("incorrect", 4), ev("incorrect", 5)]);
    expect(m.level).toBe("needs_work");
    expect(m.estimate).toBeLessThan(0.5);
  });

  it("requires a harder question before calling a topic proficient", () => {
    const easyOnly = Array.from({ length: 8 }, (_, i) => ev("correct", i, { difficulty: 1 }));
    expect(computeMastery(easyOnly).level).toBe("developing");
    const withHard = [...easyOnly.slice(0, 7), ev("correct", 7, { difficulty: 3 })];
    expect(computeMastery(withHard).level).toBe("proficient");
  });

  it("requires timed-test evidence for mastered", () => {
    const practice = Array.from({ length: 10 }, (_, i) => ev("correct", i, { difficulty: 3 }));
    expect(computeMastery(practice).level).toBe("proficient");
    const withTest = [...practice.slice(0, 9), ev("correct", 9, { difficulty: 3, source: "test" })];
    expect(computeMastery(withTest).level).toBe("mastered");
  });

  it("weights recent answers more than old ones", () => {
    const improving = [...Array.from({ length: 5 }, (_, i) => ev("correct", i)), ...Array.from({ length: 5 }, (_, i) => ev("incorrect", 10 + i))];
    const declining = [...Array.from({ length: 5 }, (_, i) => ev("incorrect", i)), ...Array.from({ length: 5 }, (_, i) => ev("correct", 10 + i))];
    expect(computeMastery(improving).estimate).toBeGreaterThan(computeMastery(declining).estimate);
  });

  it("gives less credit for hint-assisted answers", () => {
    const unaided = Array.from({ length: 6 }, (_, i) => ev("correct", i));
    const hinted = Array.from({ length: 6 }, (_, i) => ev("correct", i, { hintsUsed: 1 }));
    expect(computeMastery(hinted).estimate).toBeLessThan(computeMastery(unaided).estimate);
  });

  it("only uses the 20 most recent answers", () => {
    const old = Array.from({ length: 30 }, (_, i) => ev("incorrect", 100 + i));
    const recent = Array.from({ length: 20 }, (_, i) => ev("correct", i, { difficulty: 3 }));
    expect(computeMastery([...old, ...recent]).evidenceCount).toBe(20);
    expect(computeMastery([...old, ...recent]).estimate).toBeGreaterThan(0.9);
  });
});
