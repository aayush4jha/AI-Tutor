import { z } from "zod";
import { estimateLectureMinutes, lectureBodySchema, lectureMarkdownFragments, lectureTranscript } from "./lecture-schema";
import { plotSchema } from "./plot-schema";

export { plotSchema };

const optionLabel = z.enum(["A", "B", "C", "D"]);
const markdown = z.string().trim().min(1, "Required");
const sectionId = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase-kebab-case ids");

export const lessonSectionSchema = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("concept"), id: sectionId, title: markdown, markdown, plot: plotSchema.optional() }),
  z.object({
    kind: z.literal("example"),
    id: sectionId,
    title: markdown,
    problem: markdown,
    solution: markdown,
    plot: plotSchema.optional(),
  }),
  z.object({
    kind: z.literal("check"),
    id: sectionId,
    title: markdown,
    prompt: markdown,
    options: z.array(z.object({ id: optionLabel, text: markdown })).min(2).max(4),
    correctOptionId: optionLabel,
    explanation: markdown,
  }),
  z.object({ kind: z.literal("summary"), id: sectionId, title: markdown, markdown }),
]);

export const lessonBodySchema = z
  .object({ overview: markdown, sections: z.array(lessonSectionSchema).min(1).max(40) })
  .superRefine((body, ctx) => {
    const seen = new Set<string>();
    body.sections.forEach((s, i) => {
      if (seen.has(s.id)) ctx.addIssue({ code: "custom", path: ["sections", i, "id"], message: "Duplicate section id" });
      seen.add(s.id);
      if (s.kind === "check" && !s.options.some((o) => o.id === s.correctOptionId)) {
        ctx.addIssue({ code: "custom", path: ["sections", i, "correctOptionId"], message: "Correct option must be one of the options" });
      }
    });
  });

export const markdownBodySchema = z.object({ markdown: markdown.max(100_000) });

export type PlotSpec = z.infer<typeof plotSchema>;
export type LessonSection = z.infer<typeof lessonSectionSchema>;
export type LessonBody = z.infer<typeof lessonBodySchema>;
export type MarkdownBody = z.infer<typeof markdownBodySchema>;
export type ContentKind = "lesson" | "concept_notes" | "formula_sheet" | "revision_notes" | "lecture";

export function bodySchemaFor(kind: ContentKind) {
  if (kind === "lesson") return lessonBodySchema;
  if (kind === "lecture") return lectureBodySchema;
  return markdownBodySchema;
}

export const CONTENT_KIND_LABEL: Record<ContentKind, string> = {
  lesson: "Lesson",
  concept_notes: "Concept notes",
  formula_sheet: "Formula sheet",
  revision_notes: "Revision notes",
  lecture: "Video lecture",
};

/** Every markdown string inside a body, labelled with where it lives (for checks and search). */
export function collectMarkdown(kind: ContentKind, body: unknown): { where: string; text: string }[] {
  if (kind === "lecture") {
    const parsed = lectureBodySchema.safeParse(body);
    return parsed.success ? lectureMarkdownFragments(parsed.data) : [];
  }
  if (kind !== "lesson") {
    const parsed = markdownBodySchema.safeParse(body);
    return parsed.success ? [{ where: "markdown", text: parsed.data.markdown }] : [];
  }
  const parsed = lessonBodySchema.safeParse(body);
  if (!parsed.success) return [];
  const out = [{ where: "overview", text: parsed.data.overview }];
  parsed.data.sections.forEach((s, i) => {
    const at = `sections[${i}] (${s.title})`;
    out.push({ where: `${at}.title`, text: s.title });
    if (s.kind === "concept" || s.kind === "summary") out.push({ where: at, text: s.markdown });
    if (s.kind === "example") out.push({ where: `${at}.problem`, text: s.problem }, { where: `${at}.solution`, text: s.solution });
    if (s.kind === "check") {
      out.push({ where: `${at}.prompt`, text: s.prompt }, { where: `${at}.explanation`, text: s.explanation });
      s.options.forEach((o) => out.push({ where: `${at}.option ${o.id}`, text: o.text }));
    }
  });
  return out;
}

/** Plain text to index for search: lectures are indexed by their spoken transcript and board text. */
export function searchTextFragments(kind: ContentKind, body: unknown): string[] {
  if (kind === "lecture") {
    const parsed = lectureBodySchema.safeParse(body);
    if (!parsed.success) return [];
    return [lectureTranscript(parsed.data), ...lectureMarkdownFragments(parsed.data).map((f) => f.text)];
  }
  return collectMarkdown(kind, body).map((f) => f.text);
}

export { estimateLectureMinutes };
