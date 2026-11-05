import { compile } from "mathjs";
import { bodySchemaFor, collectMarkdown, type ContentKind, estimateLectureMinutes, lessonBodySchema } from "@/lib/content/schemas";
import { lectureBodySchema } from "@/lib/content/lecture-schema";
import { findMathIssues } from "@/lib/markdown/math-check";

export type CheckResult = { name: string; passed: boolean; detail?: string };

/** Automated checks every content version must pass before it can be submitted for review. */
export function runContentChecks(kind: ContentKind, title: string, body: unknown): CheckResult[] {
  const results: CheckResult[] = [];
  results.push({ name: "Title present", passed: title.trim().length > 0 });

  const parsed = bodySchemaFor(kind).safeParse(body);
  results.push({
    name: "Structure valid",
    passed: parsed.success,
    detail: parsed.success
      ? undefined
      : parsed.error.issues
          .slice(0, 5)
          .map((i) => `${i.path.join(".")}: ${i.message}`)
          .join("; "),
  });
  if (!parsed.success) return results;

  const mathIssues = collectMarkdown(kind, body).flatMap(({ where, text }) =>
    findMathIssues(text).map((issue) => `${where}: ${issue.message}`),
  );
  results.push({
    name: "All equations render",
    passed: mathIssues.length === 0,
    detail: mathIssues.length ? mathIssues.slice(0, 5).join("; ") : undefined,
  });

  if (kind === "lesson") {
    const lesson = lessonBodySchema.parse(body);
    const plotIssues: string[] = [];
    for (const section of lesson.sections) {
      if (!("plot" in section) || !section.plot) continue;
      for (const series of section.plot.series) {
        if (!series.expr) continue;
        try {
          const value = compile(series.expr).evaluate({ x: (section.plot.xDomain[0] + section.plot.xDomain[1]) / 2 });
          if (typeof value !== "number" || !Number.isFinite(value)) plotIssues.push(`${section.id}: "${series.expr}" is not finite`);
        } catch (error) {
          plotIssues.push(`${section.id}: ${(error as Error).message}`);
        }
      }
    }
    results.push({ name: "Graphs evaluate", passed: plotIssues.length === 0, detail: plotIssues.join("; ") || undefined });
    const kinds = new Set(lesson.sections.map((s) => s.kind));
    results.push({
      name: "Has an example and a knowledge check",
      passed: kinds.has("example") && kinds.has("check"),
    });
  }
  if (kind === "lecture") {
    const lecture = lectureBodySchema.parse(body);
    const plotIssues: string[] = [];
    for (const scene of lecture.scenes) {
      for (const item of scene.items) {
        if (item.kind !== "plot") continue;
        for (const series of item.plot.series) {
          if (!series.expr) continue;
          try {
            const value = compile(series.expr).evaluate({ x: (item.plot.xDomain[0] + item.plot.xDomain[1]) / 2 });
            if (typeof value !== "number" || !Number.isFinite(value)) plotIssues.push(`${scene.id}/${item.id}: not finite`);
          } catch (error) {
            plotIssues.push(`${scene.id}/${item.id}: ${(error as Error).message}`);
          }
        }
      }
    }
    results.push({ name: "Graphs evaluate", passed: plotIssues.length === 0, detail: plotIssues.join("; ") || undefined });
    const minutes = estimateLectureMinutes(lecture);
    results.push({ name: "Length 4–15 minutes", passed: minutes >= 4 && minutes <= 15, detail: `≈${minutes.toFixed(1)} min of narration` });
  }
  return results;
}

export const allPassed = (checks: CheckResult[]) => checks.every((c) => c.passed);
