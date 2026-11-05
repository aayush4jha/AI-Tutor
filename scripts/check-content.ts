/**
 * Validates authored content: schema rules, LaTeX rendering, answer keys, prerequisites, plots.
 *   npm run content:check                     → every authored chapter
 *   npm run content:check -- --file <module>  → every topic/test/markdown export in one module
 *   npm run content:check -- --chapter content/<subject>/<chapter>/index.ts → one chapter, plus syllabus conformance
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { MOTION_IN_A_STRAIGHT_LINE_TOPICS } from "../content/physics/motion-in-a-straight-line/plan";
import { estimateLectureMinutes } from "../src/lib/content/lecture-schema";
import type { ChapterContent, ExamTag, LectureContent, TestContent, TopicContent } from "../content/types";
import {
  type ContentIssue,
  validateChapter,
  validateMarkdownDocument,
  validateLecture,
  validateTest,
  validateTopic,
} from "../content/validate";

function report(label: string, issues: ContentIssue[]): number {
  if (issues.length === 0) {
    console.log(`✓ ${label}`);
    return 0;
  }
  console.log(`✗ ${label} — ${issues.length} issue(s)`);
  for (const issue of issues) console.log(`   • ${issue.where}: ${issue.message}`);
  return issues.length;
}

const fileFlag = process.argv.indexOf("--file");
const chapterFlag = process.argv.indexOf("--chapter");
let failures = 0;

type SyllabusTopic = { slug: string; name: string; exams: ExamTag[] };
type SyllabusChapter = { slug: string; name: string; classLevel: 11 | 12; topics: SyllabusTopic[]; unit: string; subject: string };
const syllabusFile = JSON.parse(fs.readFileSync(path.resolve("content/syllabus/jee-syllabus.json"), "utf8")) as {
  subjects: { slug: string; units: { slug: string; chapters: Omit<SyllabusChapter, "unit" | "subject">[] }[] }[];
};
const syllabusChapters: SyllabusChapter[] = syllabusFile.subjects.flatMap((s) => s.units.flatMap((u) => u.chapters.map((c) => ({ ...c, unit: u.slug, subject: s.slug }))));
/** The pilot chapter predates the one-topic-per-syllabus-topic rule (it splits the syllabus topics more finely). */
const CONFORMANCE_EXEMPT = new Set(["motion-in-a-straight-line"]);

/** Authored chapters cover the official syllabus exactly: same class and unit, one topic per syllabus topic. */
function conformance(chapter: ChapterContent): ContentIssue[] {
  if (CONFORMANCE_EXEMPT.has(chapter.slug)) return [];
  const official = syllabusChapters.find((c) => c.subject === chapter.subject && c.slug === chapter.slug);
  if (!official) return [{ where: chapter.slug, message: `no syllabus chapter ${chapter.subject}/${chapter.slug}` }];
  const issues: ContentIssue[] = [];
  if (official.classLevel !== chapter.classLevel) issues.push({ where: chapter.slug, message: `classLevel should be ${official.classLevel}` });
  if (official.unit !== chapter.unit) issues.push({ where: chapter.slug, message: `unit should be "${official.unit}"` });
  const authored = new Map(chapter.topics.map((t) => [t.slug, t]));
  for (const t of official.topics) {
    const topic = authored.get(t.slug);
    if (!topic) issues.push({ where: chapter.slug, message: `missing syllabus topic "${t.slug}" (${t.name})` });
    else if ([...topic.exams].sort().join() !== [...t.exams].sort().join()) issues.push({ where: `topic ${t.slug}`, message: `exams should be ${t.exams.join(", ")}` });
  }
  for (const slug of authored.keys()) if (!official.topics.some((t) => t.slug === slug)) issues.push({ where: `topic ${slug}`, message: "not a syllabus topic of this chapter" });
  return issues;
}

function chapterStats(chapter: ChapterContent) {
  const practice = chapter.topics.reduce((n, t) => n + t.practice.length, 0);
  const test = chapter.chapterTest.sections.reduce((n, s) => n + s.questions.length, 0);
  return `${chapter.topics.length} topics · ${practice} practice questions · ${test} test questions`;
}

if (chapterFlag !== -1) {
  // One chapter, before it is registered in content/index.ts (used while authoring).
  const file = process.argv[chapterFlag + 1];
  if (!file) throw new Error("--chapter needs the chapter's index.ts");
  const mod = (await import(pathToFileURL(path.resolve(file)).href)) as Record<string, unknown>;
  const chapter = Object.values(mod).find((v): v is ChapterContent => !!v && typeof v === "object" && "topics" in v && "chapterTest" in v);
  if (!chapter) throw new Error(`${file} exports no ChapterContent`);
  failures += report(`${chapter.subject}/${chapter.slug} (${chapterStats(chapter)})`, [...validateChapter(chapter), ...conformance(chapter)]);
} else if (fileFlag !== -1) {
  const file = process.argv[fileFlag + 1];
  if (!file) throw new Error("--file needs a path");
  const mod = (await import(pathToFileURL(path.resolve(file)).href)) as Record<string, unknown>;
  const known = new Set<string>(MOTION_IN_A_STRAIGHT_LINE_TOPICS);
  for (const [name, value] of Object.entries(mod)) {
    if (typeof value === "string") {
      failures += report(name, validateMarkdownDocument(name, value));
    } else if (value && typeof value === "object" && "lesson" in value && "practice" in value) {
      failures += report(name, validateTopic(value as TopicContent, known));
    } else if (value && typeof value === "object" && "sections" in value && "durationMinutes" in value) {
      failures += report(name, validateTest(value as TestContent, known));
    } else if (value && typeof value === "object" && "scenes" in value && "summary" in value) {
      const lecture = value as LectureContent;
      const issues = validateLecture(name, lecture);
      failures += report(name, issues);
      if (issues.length === 0) {
        const cues = lecture.scenes.reduce((n, s) => n + s.cues.length, 0);
        console.log(`   ${lecture.scenes.length} scenes · ${cues} cues · ≈${estimateLectureMinutes(lecture).toFixed(1)} min`);
      }
    }
  }
} else {
  const { authoredChapters } = await import("../content/index");
  // Question keys are global: two chapters must never share one.
  const keys = new Map<string, string>();
  const clashes: ContentIssue[] = [];
  for (const chapter of authoredChapters) {
    failures += report(`${chapter.subject}/${chapter.slug} (${chapterStats(chapter)})`, [...validateChapter(chapter), ...conformance(chapter)]);
    const all = [...chapter.topics.flatMap((t) => t.practice), ...chapter.chapterTest.sections.flatMap((s) => s.questions)];
    for (const q of all) {
      const other = keys.get(q.key);
      if (other && other !== chapter.slug) clashes.push({ where: chapter.slug, message: `question key "${q.key}" is also used in ${other}` });
      keys.set(q.key, chapter.slug);
    }
  }
  failures += report(`question keys unique across ${authoredChapters.length} chapters`, clashes);
}

process.exit(failures > 0 ? 1 : 0);
