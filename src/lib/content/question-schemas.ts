import { z } from "zod";

export const QUESTION_TYPES = ["single_correct", "multiple_correct", "numerical", "integer"] as const;
export type QuestionType = (typeof QUESTION_TYPES)[number];

export const QUESTION_TYPE_LABEL: Record<QuestionType, string> = {
  single_correct: "Single correct",
  multiple_correct: "One or more correct",
  numerical: "Numerical value",
  integer: "Integer",
};

const md = z.string().trim().min(1, "Required");

/** The editable shape of a question version (admin editor ↔ service). */
export const questionDraftSchema = z
  .object({
    type: z.enum(QUESTION_TYPES),
    stem: md.max(20_000),
    difficulty: z.coerce.number().int().min(1).max(5),
    estimatedSeconds: z.coerce.number().int().min(10).max(3600),
    exams: z.array(z.enum(["jee_main", "jee_advanced"])).min(1, "Tag at least one exam"),
    options: z.array(z.object({ label: z.enum(["A", "B", "C", "D"]), body: md, isCorrect: z.boolean() })).default([]),
    numericAnswer: z.coerce.number().finite().nullable().default(null),
    numericTolerance: z.coerce.number().min(0).nullable().default(null),
    answerUnit: z.string().trim().max(30).nullable().default(null),
    hints: z.array(md).min(1, "Add at least one hint").max(6),
    solution: md.max(30_000),
    alternativeSolution: z.string().trim().max(30_000).nullable().default(null),
    commonMistakes: z.array(md).max(8).default([]),
    changeNote: z.string().trim().max(500).nullable().default(null),
  })
  .superRefine((q, ctx) => {
    const isChoice = q.type === "single_correct" || q.type === "multiple_correct";
    if (isChoice) {
      const labels = q.options.map((o) => o.label).join("");
      if (labels !== "ABCD") ctx.addIssue({ code: "custom", path: ["options"], message: "Provide exactly four options A–D" });
      const correct = q.options.filter((o) => o.isCorrect).length;
      if (q.type === "single_correct" && correct !== 1) {
        ctx.addIssue({ code: "custom", path: ["options"], message: "Mark exactly one correct option" });
      }
      if (q.type === "multiple_correct" && correct < 1) {
        ctx.addIssue({ code: "custom", path: ["options"], message: "Mark at least one correct option" });
      }
      if (q.numericAnswer !== null) ctx.addIssue({ code: "custom", path: ["numericAnswer"], message: "Choice questions have no numeric answer" });
    } else {
      if (q.options.length > 0) ctx.addIssue({ code: "custom", path: ["options"], message: "Numeric questions have no options" });
      if (q.numericAnswer === null) ctx.addIssue({ code: "custom", path: ["numericAnswer"], message: "Enter the answer" });
      if (q.type === "integer" && q.numericAnswer !== null && !Number.isInteger(q.numericAnswer)) {
        ctx.addIssue({ code: "custom", path: ["numericAnswer"], message: "Integer questions need an integer answer" });
      }
      if (q.type === "numerical" && !(q.numericTolerance !== null && q.numericTolerance > 0)) {
        ctx.addIssue({ code: "custom", path: ["numericTolerance"], message: "Numerical questions need a tolerance > 0" });
      }
    }
  });

export type QuestionDraft = z.infer<typeof questionDraftSchema>;
export type QuestionDraftInput = z.input<typeof questionDraftSchema>;

/** A student's response as submitted from the browser. */
export const responseInputSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("option"), label: z.enum(["A", "B", "C", "D"]) }),
  z.object({ kind: z.literal("options"), labels: z.array(z.enum(["A", "B", "C", "D"])).min(1).max(4) }),
  z.object({ kind: z.literal("value"), raw: z.string().trim().min(1).max(32) }),
]);
export type ResponseInput = z.infer<typeof responseInputSchema>;
