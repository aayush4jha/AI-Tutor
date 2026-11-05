import { describe, expect, it } from "vitest";
import type { MarkingScheme } from "@/server/db/schema";
import { evaluate, marksFor, normalizeResponse, parseNumber } from "./scoring";

const MAIN: MarkingScheme = { correct: 4, incorrect: -1, unattempted: 0, partial: "none" };
const ADV_MULTI: MarkingScheme = { correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" };

describe("parseNumber", () => {
  it.each([
    ["12", 12],
    ["-3.5", -3.5],
    [" .25 ", 0.25],
    ["1,000", 1000],
    ["+7.", 7],
  ])("parses %s", (raw, value) => expect(parseNumber(raw)).toBe(value));
  it.each(["", "abc", "1e3", "2/3", "--1", "1.2.3", "NaN", "Infinity"])("rejects %s", (raw) =>
    expect(parseNumber(raw)).toBeNull(),
  );
});

describe("normalizeResponse", () => {
  it("sorts and de-duplicates multiple-correct labels", () => {
    expect(normalizeResponse({ kind: "options", labels: ["C", "A", "C"] }, "multiple_correct")).toEqual({
      kind: "options",
      labels: ["A", "C"],
    });
  });
  it("rejects a response of the wrong kind", () => {
    expect(() => normalizeResponse({ kind: "option", label: "A" }, "numerical")).toThrow(/numerical/);
  });
  it("rejects non-numeric values", () => {
    expect(() => normalizeResponse({ kind: "value", raw: "ten" }, "integer")).toThrow();
  });
});

describe("single correct (JEE Main section A: +4 / −1 / 0)", () => {
  const key = { type: "single_correct", correct: "B" } as const;
  it("correct", () => expect(marksFor(evaluate(key, { kind: "option", label: "B" }), MAIN)).toEqual({ outcome: "correct", marks: 4 }));
  it("incorrect", () => expect(marksFor(evaluate(key, { kind: "option", label: "A" }), MAIN)).toEqual({ outcome: "incorrect", marks: -1 }));
  it("unattempted", () => expect(marksFor(evaluate(key, null), MAIN)).toEqual({ outcome: "unattempted", marks: 0 }));
});

describe("numerical with tolerance", () => {
  const key = { type: "numerical", value: 2.33, tolerance: 0.01 } as const;
  it("accepts values within tolerance, including the boundary", () => {
    for (const value of [2.33, 2.32, 2.34, 2.335]) {
      expect(evaluate(key, { kind: "value", raw: String(value), value }).outcome).toBe("correct");
    }
  });
  it("rejects values outside tolerance", () => {
    expect(evaluate(key, { kind: "value", raw: "2.35", value: 2.35 }).outcome).toBe("incorrect");
  });
});

describe("integer", () => {
  const key = { type: "integer", value: 45 } as const;
  it("requires exact equality", () => {
    expect(evaluate(key, { kind: "value", raw: "45", value: 45 }).outcome).toBe("correct");
    expect(evaluate(key, { kind: "value", raw: "45.0001", value: 45.0001 }).outcome).toBe("incorrect");
  });
});

describe("JEE Advanced partial marking (one or more correct: +4 / +3 / +2 / +1 / 0 / −2)", () => {
  const all4 = { type: "multiple_correct", correct: ["A", "B", "C", "D"] } as const;
  const three = { type: "multiple_correct", correct: ["A", "B", "C"] } as const;
  const two = { type: "multiple_correct", correct: ["A", "C"] } as const;
  const one = { type: "multiple_correct", correct: ["D"] } as const;
  const pick = (...labels: string[]) => ({ kind: "options" as const, labels });
  const score = (key: Parameters<typeof evaluate>[0], labels: string[] | null) =>
    marksFor(evaluate(key, labels ? pick(...labels) : null), ADV_MULTI).marks;

  it("+4 only when exactly all correct options are chosen", () => {
    expect(score(all4, ["A", "B", "C", "D"])).toBe(4);
    expect(score(three, ["A", "B", "C"])).toBe(4);
    expect(score(one, ["D"])).toBe(4);
  });
  it("+3 when all four are correct and three are chosen", () => expect(score(all4, ["A", "B", "D"])).toBe(3));
  it("+2 when three or more are correct and two correct are chosen", () => {
    expect(score(three, ["A", "C"])).toBe(2);
    expect(score(all4, ["B", "C"])).toBe(2);
  });
  it("+1 when two or more are correct and one correct is chosen", () => {
    expect(score(two, ["C"])).toBe(1);
    expect(score(three, ["B"])).toBe(1);
    expect(score(all4, ["D"])).toBe(1);
  });
  it("0 when nothing is chosen", () => {
    expect(score(two, null)).toBe(0);
    expect(score(two, [])).toBe(0);
  });
  it("−2 when any incorrect option is chosen", () => {
    expect(score(two, ["A", "B"])).toBe(-2);
    expect(score(two, ["A", "B", "C", "D"])).toBe(-2);
    expect(score(one, ["A"])).toBe(-2);
  });
  it("without partial marking, a partial selection is simply incorrect", () => {
    expect(marksFor(evaluate(two, pick("A")), MAIN)).toEqual({ outcome: "incorrect", marks: -1 });
  });
});
