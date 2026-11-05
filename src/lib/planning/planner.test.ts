import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { inRange, weekday } from "./calendar";
import { generatePlan, type PlanChapter } from "./planner";
import { TEACHING_ORDER } from "./sequence";
import { defaultSettings, planSettingsSchema } from "./settings";

type SyllabusFile = {
  subjects: { slug: "physics" | "chemistry" | "mathematics"; units: { chapters: { slug: string; name: string; classLevel: 11 | 12; topics: { slug: string; name: string; exams: ("jee_main" | "jee_advanced")[] }[] }[] }[] }[];
};
const file = JSON.parse(fs.readFileSync(path.join(process.cwd(), "content/syllabus/jee-syllabus.json"), "utf8")) as SyllabusFile;
const syllabus: PlanChapter[] = file.subjects.flatMap((s) => s.units.flatMap((u) => u.chapters.map((c) => ({ ...c, subject: s.slug }))));
const TODAY = "2026-11-04";
const twoYear = () => defaultSettings({ classStatus: "class_11", targetYear: 2029, targetExam: "jee_main_advanced" }, TODAY);

describe("teaching order", () => {
  it("lists every syllabus chapter exactly once, under its own subject and class", () => {
    for (const subject of ["physics", "chemistry", "mathematics"] as const) {
      for (const level of [11, 12] as const) {
        const expected = syllabus.filter((c) => c.subject === subject && c.classLevel === level).map((c) => c.slug).sort();
        expect([...TEACHING_ORDER[subject][level]].sort()).toEqual(expected);
      }
    }
  });
});

describe("course plan", () => {
  const settings = twoYear();
  const plan = generatePlan(settings, syllabus);
  const classes = plan.days.flatMap((d) => d.blocks.filter((b) => b.kind === "class"));
  const blocking = plan.windows.filter((w) => w.kind !== "vacation");

  it("starts a two-year course in April of Class 11 and ends at JEE Advanced", () => {
    expect(planSettingsSchema.safeParse(settings).success).toBe(true);
    expect(plan.start).toBe("2027-04-01");
    expect(plan.end).toBe(plan.windows.find((w) => w.key === "jee-advanced")!.to);
    expect(plan.phases.map((p) => p.key)).toEqual(["class11", "consolidate11", "class12", "revision", "main1", "boards", "main2", "advanced"]);
  });

  it("teaches every chapter, Class 11 before Class 12, at a comfortable-to-brisk pace", () => {
    expect(plan.chapters).toHaveLength(syllabus.length);
    for (const c of plan.chapters) expect(c.lastClass, c.slug).not.toBeNull();
    const lastClass11 = plan.chapters.filter((c) => c.classLevel === 11).map((c) => c.lastClass!).sort().at(-1)!;
    const firstClass12 = plan.chapters.filter((c) => c.classLevel === 12).map((c) => c.firstClass!).sort()[0]!;
    expect(lastClass11 < firstClass12).toBe(true);
    expect(plan.warnings.filter((w) => w.level === "warning")).toEqual([]);
  });

  it("holds classes only on the chosen days, never during exams or holidays, and never more than the daily limit", () => {
    for (const c of classes) {
      expect(settings.classDays).toContain(weekday(c.date));
      expect(blocking.find((w) => inRange(c.date, w.from, w.to))?.key).toBeUndefined();
    }
    const perDay = new Map<string, number>();
    for (const c of classes) perDay.set(c.date, (perDay.get(c.date) ?? 0) + 1);
    expect(Math.max(...perDay.values())).toBeLessThanOrEqual(settings.classesPerDay);
  });

  it("tests each chapter after its last class, and each month on what has been taught", () => {
    const tests = plan.days.flatMap((d) => d.blocks.filter((b) => b.kind === "test"));
    for (const c of plan.chapters) {
      expect(c.testDate! > c.lastClass!, c.slug).toBe(true);
      expect(tests.some((t) => t.test?.scope === "chapter" && t.test.chapterSlugs.includes(c.slug) && t.date === c.testDate)).toBe(true);
    }
    // At a comfortable pace nearly every chapter gets its own test.
    expect(tests.filter((t) => t.test?.scope === "chapter" && t.test.chapterSlugs.length === 1).length).toBeGreaterThan(plan.chapters.length * 0.8);
    const monthly = tests.filter((t) => t.test?.scope === "monthly");
    expect(monthly.length).toBeGreaterThanOrEqual(18);
    for (const m of monthly) {
      expect(weekday(m.date)).toBe(0);
      for (const slug of m.test!.chapterSlugs) expect(plan.chapters.find((c) => c.slug === slug)!.lastClass! < m.date).toBe(true);
    }
    expect(tests.some((t) => t.test?.scope === "mock_main")).toBe(true);
    expect(tests.some((t) => t.test?.scope === "mock_advanced")).toBe(true);
    expect(tests.some((t) => t.key === "full-syllabus:class11")).toBe(true);
  });

  it("gives every ordinary day sport, sleep and a balance of practice, revision and rest", () => {
    const ordinary = plan.days.filter((d) => d.type === "study" || d.type === "weekend");
    for (const d of ordinary) {
      expect(d.blocks.some((b) => b.kind === "sleep"), d.date).toBe(true);
      expect(d.blocks.some((b) => b.kind === "sport"), d.date).toBe(true);
    }
    expect(plan.days.filter((d) => d.type === "weekend").every((d) => d.blocks.some((b) => b.kind === "co_curricular"))).toBe(true);
    expect(plan.days.some((d) => d.type === "school_exam" && d.blocks.some((b) => b.kind === "school_prep"))).toBe(true);
    expect(plan.days.some((d) => d.type === "class" && d.blocks.some((b) => b.kind === "topic_test"))).toBe(true);
  });

  it("is deterministic: the same settings produce the same plan and keys", () => {
    const again = generatePlan(settings, syllabus);
    expect(again.days.flatMap((d) => d.blocks.map((b) => b.key))).toEqual(plan.days.flatMap((d) => d.blocks.map((b) => b.key)));
    const keys = plan.days.flatMap((d) => d.blocks.map((b) => b.key));
    expect(new Set(keys).size).toBe(keys.length);
  });
});

describe("plan options", () => {
  it("leaves out Advanced-only chapters for JEE Main students and ends after session 2", () => {
    const plan = generatePlan({ ...twoYear(), targetExam: "jee_main" }, syllabus);
    expect(plan.chapters.find((c) => c.slug === "hydrogen")).toBeUndefined();
    expect(plan.chapters.find((c) => c.slug === "laws-of-motion")).toBeDefined();
    expect(plan.phases.at(-1)!.key).toBe("main2");
  });

  it("moves classes when a student sets their school's real exam dates", () => {
    const base = twoYear();
    const plan = generatePlan({ ...base, overrides: { "class11-half-yearly": { from: "2027-10-04", to: "2027-10-15" } } }, syllabus);
    const window = plan.windows.find((w) => w.key === "class11-half-yearly")!;
    expect(window).toMatchObject({ from: "2027-10-04", estimated: false });
    const classDays = plan.days.filter((d) => inRange(d.date, "2027-10-04", "2027-10-15"));
    expect(classDays.every((d) => d.type === "school_exam" || d.type === "holiday" || d.type === "weekend" || d.blocks.every((b) => b.kind !== "class"))).toBe(true);
  });

  it("warns plainly when a late start makes the course compressed", () => {
    const late = generatePlan(defaultSettings({ classStatus: "class_11", targetYear: 2028 }, TODAY), syllabus);
    expect(late.start).toBe("2026-11-09");
    expect(late.warnings.some((w) => w.level === "warning" && /compressed/.test(w.message))).toBe(true);
  });

  it("keeps the revision months for mocks even when the course is compressed", () => {
    const plan = generatePlan(defaultSettings({ classStatus: "dropper", targetYear: 2027 }, TODAY), syllabus);
    expect(plan.stats.mocks).toBeGreaterThanOrEqual(10);
    expect(plan.chapters.every((c) => !c.lastClass || c.testDate)).toBe(true);
  });

  it("plans droppers without school and with three classes a day", () => {
    const settings = defaultSettings({ classStatus: "dropper", targetYear: 2028 }, TODAY);
    const plan = generatePlan(settings, syllabus);
    expect(settings.classesPerDay).toBe(3);
    expect(plan.days.flatMap((d) => d.blocks).some((b) => b.kind === "school")).toBe(false);
    expect(plan.windows.some((w) => w.kind === "board_exam" || w.kind === "school_exam")).toBe(false);
  });

  it("re-plans without the topics already covered", () => {
    const covered = new Set(syllabus.find((c) => c.slug === "units-and-measurements")!.topics.map((t) => t.slug));
    const plan = generatePlan(twoYear(), syllabus, { coveredTopics: covered });
    expect(plan.chapters.find((c) => c.slug === "units-and-measurements")).toBeUndefined();
  });
});
