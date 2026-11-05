/** Demo-environment accounts. Never seed these into production. */
export const DEMO_PASSWORD = "GurukulDemo#2026";

export const DEMO_USERS = {
  student: { email: "student@demo.gurukul.ai", name: "Aarav Sharma", role: "student" as const },
  educator: { email: "educator@demo.gurukul.ai", name: "Demo Educator", role: "educator" as const },
  reviewer: { email: "reviewer@demo.gurukul.ai", name: "Demo Reviewer", role: "reviewer" as const },
  admin: { email: "admin@demo.gurukul.ai", name: "Demo Admin", role: "admin" as const },
};

export const SEED_REVIEW_NOTE =
  "Demo seed: passed automated checks (structure, LaTeX rendering, answer keys recomputed by the author). " +
  "Not yet reviewed by a subject-matter expert — required before production use.";
