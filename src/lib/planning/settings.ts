import { z } from "zod";
import { addDays, type IsoDate, isoDate, startOfWeek, weekday } from "./calendar";

/**
 * A long-term course, not a crash course:
 * - two_year: starts in Class 11 (target JEE ≈ 2 years away), Class 11 taught alongside school, then Class 12;
 * - one_year: Class 12 students, Class 12 at full depth with a faster recap of Class 11;
 * - dropper: after Class 12, the whole syllabus with no school or board exams in the way.
 */
export const PROGRAMMES = ["two_year", "one_year", "dropper"] as const;
export type Programme = (typeof PROGRAMMES)[number];
export const PROGRAMME_LABEL: Record<Programme, string> = {
  two_year: "Two-year course (Class 11 + 12)",
  one_year: "One-year course (Class 12)",
  dropper: "One-year course (after Class 12)",
};

const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use HH:MM");
const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD");

export const planSettingsSchema = z
  .object({
    programme: z.enum(PROGRAMMES),
    targetYear: z.number().int().min(2026).max(2035),
    targetExam: z.enum(["jee_main", "jee_main_advanced"]),
    startDate: date,
    /** 3 or 4 class days a week (0 = Sunday … 6 = Saturday). */
    classDays: z.array(z.number().int().min(0).max(6)).min(3).max(4),
    /** When the first class of a class day starts; 90-minute classes follow each other with 15-minute breaks. */
    classStart: time,
    /** Classes per class day: two after school, up to three for students not in school. */
    classesPerDay: z.number().int().min(2).max(3),
    school: z.object({ start: time, end: time }),
    /** Student-set dates for exams and holidays, by calendar window key. */
    overrides: z.record(z.string(), z.object({ from: date, to: date })).default({}),
  })
  .superRefine((s, ctx) => {
    if (new Set(s.classDays).size !== s.classDays.length) ctx.addIssue({ code: "custom", path: ["classDays"], message: "Pick each day once" });
    if (s.school.end <= s.school.start) ctx.addIssue({ code: "custom", path: ["school"], message: "School must end after it starts" });
    for (const [key, w] of Object.entries(s.overrides)) {
      if (w.to < w.from) ctx.addIssue({ code: "custom", path: ["overrides", key], message: "End date is before start date" });
    }
  });

export type PlanSettings = z.infer<typeof planSettingsSchema>;

/** Students in school take classes after school; droppers in the morning. */
export const attendsSchool = (p: Programme) => p !== "dropper";

/** The programme a student's class status implies. */
export function programmeFor(classStatus: string | null | undefined): Programme {
  return classStatus === "class_12" ? "one_year" : classStatus === "dropper" ? "dropper" : "two_year";
}

/** When each programme's teaching normally begins, for a student taking JEE Main in January of `targetYear`. */
export function usualStart(programme: Programme, targetYear: number): IsoDate {
  if (programme === "two_year") return isoDate(targetYear - 2, 4, 1);
  if (programme === "one_year") return isoDate(targetYear - 1, 4, 1);
  return isoDate(targetYear - 1, 6, 1);
}

/** Defaults: the course starts at its usual date, or next Monday for students joining late. */
export function defaultSettings(profile: { classStatus?: string | null; targetYear?: number | null; targetExam?: string | null }, today: IsoDate): PlanSettings {
  const programme = programmeFor(profile.classStatus);
  const targetYear = profile.targetYear ?? Number(today.slice(0, 4)) + (programme === "two_year" ? 2 : 1);
  const nextMonday = weekday(today) === 1 ? today : addDays(startOfWeek(today), 7);
  const usual = usualStart(programme, targetYear);
  return {
    programme,
    targetYear,
    targetExam: profile.targetExam === "jee_main" ? "jee_main" : "jee_main_advanced",
    startDate: usual > today ? usual : nextMonday,
    // Monday, Wednesday, Friday and Saturday: no two class days in a row except at the weekend.
    classDays: [1, 3, 5, 6],
    classStart: attendsSchool(programme) ? "16:30" : "09:30",
    classesPerDay: attendsSchool(programme) ? 2 : 3,
    school: { start: "07:30", end: "14:00" },
    overrides: {},
  };
}
