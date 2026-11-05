import { describe, expect, it } from "vitest";
import { suggestedExamYear } from "./profile-fields";

describe("suggested exam year", () => {
  it("follows the April–March school year", () => {
    const nov2026 = new Date("2026-11-04T12:00:00+05:30");
    expect(suggestedExamYear("class_11", nov2026)).toBe(2028);
    expect(suggestedExamYear("class_12", nov2026)).toBe(2027);
    expect(suggestedExamYear("dropper", nov2026)).toBe(2027);
    // Still Class 11 in March; a new Class 11 begins in April.
    expect(suggestedExamYear("class_11", new Date("2027-03-15T12:00:00+05:30"))).toBe(2028);
    expect(suggestedExamYear("class_11", new Date("2027-04-15T12:00:00+05:30"))).toBe(2029);
  });
});
