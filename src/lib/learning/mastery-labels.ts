export type MasteryLevel = "not_started" | "insufficient_evidence" | "needs_work" | "developing" | "proficient" | "mastered";

export const MASTERY_LEVEL_LABEL: Record<MasteryLevel, string> = {
  not_started: "Not started",
  insufficient_evidence: "Too early to tell",
  needs_work: "Needs work",
  developing: "Developing",
  proficient: "Proficient",
  mastered: "Mastered",
};
