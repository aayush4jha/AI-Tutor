import type { MarkingScheme } from "@/server/db/schema";

export function describeMarking(m: MarkingScheme) {
  const neg = m.incorrect === 0 ? "no negative marking" : `${m.incorrect} for a wrong answer`;
  const partial = m.partial === "jee_advanced_multi" ? ", partial credit (+1 to +3) when only correct options are chosen" : "";
  return `+${m.correct} if correct, ${neg}${partial}, ${m.unattempted} if unanswered`;
}
