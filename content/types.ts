/**
 * Authoring format for curriculum content.
 *
 * Content is written as typed TypeScript modules, validated by `npm run content:check`
 * (schema, LaTeX rendering, answer-key consistency), and imported into the database by the
 * seed as *versions* that go through the normal review → publish workflow.
 *
 * Markdown fields support GitHub-flavoured markdown plus LaTeX: `$inline$` and `$$display$$`
 * (display math on its own lines). Use String.raw template literals (`md`) so backslashes survive.
 */

export type ExamTag = "jee_main" | "jee_advanced";
export type Difficulty = 1 | 2 | 3 | 4 | 5;
export type OptionLabel = "A" | "B" | "C" | "D";

/** Tag for markdown with LaTeX: md`...` keeps backslashes literal. */
export const md = String.raw;

export interface PlotSeries {
  label?: string;
  /** Piecewise-linear points [x, y]. */
  points?: [number, number][];
  /** A mathjs expression in `x`, sampled across xDomain (or `from`/`to`). */
  expr?: string;
  from?: number;
  to?: number;
  dashed?: boolean;
}

export interface PlotSpec {
  title?: string;
  xLabel: string;
  yLabel: string;
  xDomain: [number, number];
  yDomain: [number, number];
  series: PlotSeries[];
  /** Labelled points to highlight. */
  annotations?: { x: number; y: number; text: string }[];
}

export type LessonSection =
  | { kind: "concept"; id: string; title: string; markdown: string; plot?: PlotSpec }
  | { kind: "example"; id: string; title: string; problem: string; solution: string; plot?: PlotSpec }
  | {
      kind: "check";
      id: string;
      title: string;
      prompt: string;
      options: { id: OptionLabel; text: string }[];
      correctOptionId: OptionLabel;
      explanation: string;
    }
  | { kind: "summary"; id: string; title: string; markdown: string };

export interface LessonContent {
  title: string;
  /** One-paragraph overview shown before the lesson starts. */
  overview: string;
  sections: LessonSection[];
}

interface QuestionBase {
  /** Stable, globally unique key, e.g. "phy-msl-disp-p1". Never reuse or rename once published. */
  key: string;
  /** Topic slug within the chapter (required for chapter-test questions; implied for topic practice). */
  topic?: string;
  subtopic?: string;
  exams: ExamTag[];
  difficulty: Difficulty;
  estimatedSeconds: number;
  /** Markdown problem statement. */
  stem: string;
  /** Progressive hints, gentlest first. Practice shows them one at a time. */
  hints: string[];
  /** Full worked solution (markdown). */
  solution: string;
  /** Optional alternative method or exam shortcut. */
  alternativeSolution?: string;
  commonMistakes?: string[];
}

export type QuestionContent = QuestionBase &
  (
    | { type: "single_correct"; options: { id: OptionLabel; text: string }[]; correct: OptionLabel }
    | { type: "multiple_correct"; options: { id: OptionLabel; text: string }[]; correct: OptionLabel[] }
    /** Accepted when |response − answer| ≤ tolerance. */
    | { type: "numerical"; answer: number; tolerance: number; unit?: string }
    | { type: "integer"; answer: number; unit?: string }
  );

export interface TopicContent {
  slug: string;
  name: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  exams: ExamTag[];
  /** Official syllabus wording this topic covers, per exam. */
  officialText: Partial<Record<ExamTag, string>>;
  /** Topic slugs within the same chapter. */
  prerequisites: string[];
  subtopics: { slug: string; name: string }[];
  /** Learning objectives, each starting with a verb ("Distinguish…", "Compute…"). */
  objectives: string[];
  misconceptions: string[];
  keyFormulas: { latex: string; description: string }[];
  lesson: LessonContent;
  /** Concept notes (markdown): definitions, formulas, derivations, common mistakes. */
  notes: string;
  /** Practice questions for this topic (not used in tests). */
  practice: QuestionContent[];
}

export interface MarkingSchemeContent {
  correct: number;
  incorrect: number;
  unattempted: number;
  partial: "none" | "jee_advanced_multi";
}

export interface TestContent {
  slug: string;
  title: string;
  description: string;
  durationMinutes: number;
  /** Markdown instructions shown before starting. */
  instructions: string;
  sections: {
    title: string;
    instructions: string;
    marking: MarkingSchemeContent;
    /** Every question must set `topic`. */
    questions: QuestionContent[];
  }[];
}

export type { LectureBody, LectureCue, LectureItem, LectureScene } from "../src/lib/content/lecture-schema";
import type { LectureBody } from "../src/lib/content/lecture-schema";

/**
 * A narrated board lecture for one topic. Narration is plain spoken English (maths in words); board items carry
 * the LaTeX. Validated by `lectureBodySchema` plus the content checks.
 */
export type LectureContent = { title: string } & LectureBody;

export interface ChapterContent {
  subject: string;
  unit: string;
  slug: string;
  name: string;
  classLevel: 11 | 12;
  description: string;
  topics: TopicContent[];
  /** Chapter formula sheet (markdown). */
  formulaSheet: string;
  chapterTest: TestContent;
  /** Narrated lectures keyed by topic slug. */
  lectures?: Record<string, LectureContent>;
}
