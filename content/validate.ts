import { compile } from "mathjs";
import { findMathIssues } from "../src/lib/markdown/math-check";
import { estimateLectureMinutes, lectureBodySchema, lectureMarkdownFragments } from "../src/lib/content/lecture-schema";
import type { ChapterContent, LectureContent, LessonSection, PlotSpec, QuestionContent, TestContent, TopicContent } from "./types";

export type ContentIssue = { where: string; message: string };

const LABELS = ["A", "B", "C", "D"] as const;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function checkMarkdown(issues: ContentIssue[], where: string, markdown: string | undefined, required = true) {
  if (markdown === undefined || markdown.trim() === "") {
    if (required) issues.push({ where, message: "is empty" });
    return;
  }
  if (/\bTODO\b|\bTBD\b|lorem ipsum/i.test(markdown)) issues.push({ where, message: "contains placeholder text" });
  for (const issue of findMathIssues(markdown)) {
    issues.push({ where, message: `LaTeX: ${issue.message} — in: ${issue.expression}` });
  }
}

function checkPlot(issues: ContentIssue[], where: string, plot: PlotSpec) {
  const [x0, x1] = plot.xDomain;
  const [y0, y1] = plot.yDomain;
  if (!(x1 > x0) || !(y1 > y0)) issues.push({ where, message: "plot domain must be increasing" });
  if (plot.series.length === 0) issues.push({ where, message: "plot has no series" });
  plot.series.forEach((series, i) => {
    const sw = `${where} series[${i}]`;
    if (!series.points && !series.expr) issues.push({ where: sw, message: "needs points or expr" });
    if (series.expr) {
      try {
        const fn = compile(series.expr);
        const from = series.from ?? x0;
        const to = series.to ?? x1;
        for (let k = 0; k <= 10; k++) {
          const x = from + ((to - from) * k) / 10;
          const y = fn.evaluate({ x });
          if (typeof y !== "number" || !Number.isFinite(y)) {
            issues.push({ where: sw, message: `expr is not finite at x=${x}` });
            break;
          }
        }
      } catch (error) {
        issues.push({ where: sw, message: `expr does not compile: ${(error as Error).message}` });
      }
    }
  });
}

function checkSection(issues: ContentIssue[], where: string, section: LessonSection) {
  if (!SLUG.test(section.id)) issues.push({ where, message: `section id "${section.id}" is not kebab-case` });
  if (!section.title.trim()) issues.push({ where, message: "section title is empty" });
  switch (section.kind) {
    case "concept":
    case "summary":
      checkMarkdown(issues, `${where}.markdown`, section.markdown);
      break;
    case "example":
      checkMarkdown(issues, `${where}.problem`, section.problem);
      checkMarkdown(issues, `${where}.solution`, section.solution);
      break;
    case "check": {
      checkMarkdown(issues, `${where}.prompt`, section.prompt);
      checkMarkdown(issues, `${where}.explanation`, section.explanation);
      const ids = section.options.map((o) => o.id);
      if (new Set(ids).size !== ids.length) issues.push({ where, message: "duplicate option ids" });
      if (!ids.includes(section.correctOptionId)) issues.push({ where, message: "correctOptionId not among options" });
      section.options.forEach((o) => checkMarkdown(issues, `${where}.option ${o.id}`, o.text));
      break;
    }
  }
  if ("plot" in section && section.plot) checkPlot(issues, `${where}.plot`, section.plot);
}

export function checkQuestion(issues: ContentIssue[], where: string, q: QuestionContent) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(q.key)) issues.push({ where, message: `key "${q.key}" is not kebab-case` });
  if (q.exams.length === 0) issues.push({ where, message: "no exams tagged" });
  if (q.estimatedSeconds < 10 || q.estimatedSeconds > 3600) issues.push({ where, message: "estimatedSeconds out of range" });
  if (q.hints.length === 0) issues.push({ where, message: "needs at least one hint" });
  checkMarkdown(issues, `${where}.stem`, q.stem);
  checkMarkdown(issues, `${where}.solution`, q.solution);
  checkMarkdown(issues, `${where}.alternativeSolution`, q.alternativeSolution, false);
  q.hints.forEach((h, i) => checkMarkdown(issues, `${where}.hints[${i}]`, h));
  q.commonMistakes?.forEach((m, i) => checkMarkdown(issues, `${where}.commonMistakes[${i}]`, m));

  if (q.type === "single_correct" || q.type === "multiple_correct") {
    const ids = q.options.map((o) => o.id);
    if (ids.length !== 4 || LABELS.some((l, i) => ids[i] !== l)) {
      issues.push({ where, message: "options must be exactly A, B, C, D in order" });
    }
    q.options.forEach((o) => checkMarkdown(issues, `${where}.option ${o.id}`, o.text));
    const bodies = q.options.map((o) => o.text.trim());
    if (new Set(bodies).size !== bodies.length) issues.push({ where, message: "duplicate option text" });
    if (q.type === "single_correct" && !ids.includes(q.correct)) {
      issues.push({ where, message: "correct option not among options" });
    }
    if (q.type === "multiple_correct") {
      if (q.correct.length === 0) issues.push({ where, message: "multiple_correct needs at least one correct option" });
      if (new Set(q.correct).size !== q.correct.length) issues.push({ where, message: "duplicate correct options" });
      if (q.correct.some((c) => !ids.includes(c))) issues.push({ where, message: "correct option not among options" });
    }
  } else if (q.type === "numerical") {
    if (!Number.isFinite(q.answer)) issues.push({ where, message: "answer must be finite" });
    if (!(q.tolerance > 0)) issues.push({ where, message: "tolerance must be > 0" });
  } else if (q.type === "integer") {
    if (!Number.isInteger(q.answer)) issues.push({ where, message: "integer answer must be an integer" });
  }
}

function hasCycle(topics: TopicContent[]): string | null {
  const graph = new Map(topics.map((t) => [t.slug, t.prerequisites]));
  const state = new Map<string, "visiting" | "done">();
  const visit = (slug: string, path: string[]): string | null => {
    if (state.get(slug) === "done") return null;
    if (state.get(slug) === "visiting") return [...path, slug].join(" → ");
    state.set(slug, "visiting");
    for (const pre of graph.get(slug) ?? []) {
      const cycle = visit(pre, [...path, slug]);
      if (cycle) return cycle;
    }
    state.set(slug, "done");
    return null;
  };
  for (const t of topics) {
    const cycle = visit(t.slug, []);
    if (cycle) return cycle;
  }
  return null;
}

type KeyRegistry = Map<string, string>;

function registerKey(issues: ContentIssue[], keys: KeyRegistry, key: string, where: string) {
  const existing = keys.get(key);
  if (existing) issues.push({ where, message: `duplicate question key "${key}" (also at ${existing})` });
  keys.set(key, where);
}

/** Validates one topic. `knownTopicSlugs` is used to check prerequisites. */
export function validateTopic(
  topic: TopicContent,
  knownTopicSlugs: Set<string>,
  keys: KeyRegistry = new Map(),
): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const tw = `topic ${topic.slug}`;
  if (!SLUG.test(topic.slug)) issues.push({ where: tw, message: "slug is not kebab-case" });
  if (topic.objectives.length < 2) issues.push({ where: tw, message: "needs at least two objectives" });
  if (topic.exams.length === 0) issues.push({ where: tw, message: "no exams tagged" });
  for (const exam of topic.exams) {
    if (!topic.officialText[exam]) issues.push({ where: tw, message: `missing officialText for ${exam}` });
  }
  for (const pre of topic.prerequisites) {
    if (!knownTopicSlugs.has(pre)) issues.push({ where: tw, message: `unknown prerequisite "${pre}"` });
    if (pre === topic.slug) issues.push({ where: tw, message: "topic lists itself as a prerequisite" });
  }
  topic.keyFormulas.forEach((f, i) => checkMarkdown(issues, `${tw}.keyFormulas[${i}]`, `$${f.latex}$`));
  topic.misconceptions.forEach((m, i) => checkMarkdown(issues, `${tw}.misconceptions[${i}]`, m));
  topic.objectives.forEach((o, i) => checkMarkdown(issues, `${tw}.objectives[${i}]`, o));
  checkMarkdown(issues, `${tw}.lesson.overview`, topic.lesson.overview);
  checkMarkdown(issues, `${tw}.notes`, topic.notes);

  const sectionIds = new Set<string>();
  topic.lesson.sections.forEach((section, i) => {
    const sw = `${tw}.lesson.sections[${i}]`;
    if (sectionIds.has(section.id)) issues.push({ where: sw, message: `duplicate section id "${section.id}"` });
    sectionIds.add(section.id);
    checkSection(issues, sw, section);
  });
  const kinds = new Set(topic.lesson.sections.map((s) => s.kind));
  for (const required of ["concept", "example", "check", "summary"] as const) {
    if (!kinds.has(required)) issues.push({ where: `${tw}.lesson`, message: `has no "${required}" section` });
  }

  if (topic.practice.length < 5) issues.push({ where: tw, message: "needs at least 5 practice questions" });
  topic.practice.forEach((q, i) => {
    const qw = `${tw}.practice[${i}] ${q.key}`;
    registerKey(issues, keys, q.key, qw);
    if (q.topic && q.topic !== topic.slug) issues.push({ where: qw, message: "topic does not match parent topic" });
    if (q.subtopic && !topic.subtopics.some((s) => s.slug === q.subtopic)) {
      issues.push({ where: qw, message: `unknown subtopic "${q.subtopic}"` });
    }
    checkQuestion(issues, qw, q);
  });
  return issues;
}

export function validateTest(
  test: TestContent,
  knownTopicSlugs: Set<string>,
  keys: KeyRegistry = new Map(),
): ContentIssue[] {
  const issues: ContentIssue[] = [];
  checkMarkdown(issues, `test ${test.slug}.instructions`, test.instructions);
  checkMarkdown(issues, `test ${test.slug}.description`, test.description);
  if (test.durationMinutes < 5) issues.push({ where: `test ${test.slug}`, message: "duration too short" });
  test.sections.forEach((section, si) => {
    const sw = `test ${test.slug}.sections[${si}]`;
    if (section.questions.length === 0) issues.push({ where: sw, message: "section has no questions" });
    const hasMulti = section.questions.some((q) => q.type === "multiple_correct");
    if (hasMulti !== (section.marking.partial === "jee_advanced_multi")) {
      issues.push({ where: sw, message: "partial marking must be set exactly when the section has multiple-correct questions" });
    }
    section.questions.forEach((q, qi) => {
      const qw = `${sw}.questions[${qi}] ${q.key}`;
      registerKey(issues, keys, q.key, qw);
      if (!q.topic || !knownTopicSlugs.has(q.topic)) issues.push({ where: qw, message: `unknown topic "${q.topic}"` });
      checkQuestion(issues, qw, q);
    });
  });
  return issues;
}

export function validateMarkdownDocument(where: string, markdown: string): ContentIssue[] {
  const issues: ContentIssue[] = [];
  checkMarkdown(issues, where, markdown);
  return issues;
}

export function validateLecture(where: string, lecture: LectureContent): ContentIssue[] {
  const issues: ContentIssue[] = [];
  if (!lecture.title?.trim()) issues.push({ where, message: "title is empty" });
  const parsed = lectureBodySchema.safeParse({ summary: lecture.summary, scenes: lecture.scenes });
  if (!parsed.success) {
    for (const issue of parsed.error.issues) issues.push({ where: `${where}.${issue.path.join(".")}`, message: issue.message });
    return issues;
  }
  for (const fragment of lectureMarkdownFragments(parsed.data)) checkMarkdown(issues, `${where}.${fragment.where}`, fragment.text);
  for (const scene of parsed.data.scenes) {
    for (const item of scene.items) if (item.kind === "plot") checkPlot(issues, `${where}.${scene.id}/${item.id}`, item.plot);
  }
  const minutes = estimateLectureMinutes(parsed.data);
  if (minutes < 4 || minutes > 15) issues.push({ where, message: `estimated length ${minutes.toFixed(1)} min is outside 4–15 min` });
  return issues;
}

export function validateChapter(chapter: ChapterContent): ContentIssue[] {
  const issues: ContentIssue[] = [];
  const keys: KeyRegistry = new Map();
  const topicSlugs = new Set(chapter.topics.map((t) => t.slug));
  if (topicSlugs.size !== chapter.topics.length) issues.push({ where: chapter.slug, message: "duplicate topic slugs" });

  issues.push(...validateMarkdownDocument(`${chapter.slug}.description`, chapter.description));
  issues.push(...validateMarkdownDocument(`${chapter.slug}.formulaSheet`, chapter.formulaSheet));
  for (const topic of chapter.topics) issues.push(...validateTopic(topic, topicSlugs, keys));
  const cycle = hasCycle(chapter.topics);
  if (cycle) issues.push({ where: "prerequisites", message: `cycle: ${cycle}` });
  issues.push(...validateTest(chapter.chapterTest, topicSlugs, keys));
  for (const [topic, lecture] of Object.entries(chapter.lectures ?? {})) {
    if (!topicSlugs.has(topic)) issues.push({ where: `lecture ${topic}`, message: "lecture for an unknown topic" });
    issues.push(...validateLecture(`lecture ${topic}`, lecture));
  }
  return issues;
}
