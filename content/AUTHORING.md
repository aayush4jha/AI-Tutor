# Authoring a chapter

Each chapter is a set of typed TypeScript modules: a lesson, notes and practice questions per topic, a formula sheet, and a chapter test. They are validated by `npm run content:check`, then seeded as **draft-reviewed AI content**: provenance `ai_generated`, pending subject-expert review before launch. The pilot chapter [`physics/motion-in-a-straight-line`](physics/motion-in-a-straight-line) is the reference for style and depth. Read one topic file, `chapter-test.ts` and `formula-sheet.ts` before writing. New chapters do not need lectures.

The types are in [`types.ts`](types.ts) and the rules in [`validate.ts`](validate.ts).

## Who it is for

Indian students preparing for JEE Main and JEE Advanced, in Class 11, Class 12, or after Class 12. Write in clear, plain English. Be correct to JEE Advanced standard, aligned with NCERT, and explain why things are true. Use SI units. State g (9.8 m/s² or 10 m/s²) whenever it matters. Use Indian contexts where natural: trains, cricket, monsoon, a rupee coin.

## Files

```
content/<subject>/<chapter-slug>/
  index.ts           export const chapter: ChapterContent = { … }
  formula-sheet.ts   export const formulaSheet = md`…`
  chapter-test.ts    export const chapterTest: TestContent = { … }
  topics/01-<topic-slug>.ts   export const <camelCaseTopic>: TopicContent = { … }
  topics/02-…
```

Import `md`, `ChapterContent`, `TestContent`, `TopicContent` and `QuestionContent` from `../../types` (topics: `../../../types`). Write every markdown field with the `md` tag (String.raw), so backslashes survive.

## The chapter must match the syllabus exactly

Look up the chapter in [`syllabus/jee-syllabus.json`](syllabus/jee-syllabus.json) (`subjects[].units[].chapters[]`).

- `subject`, `unit` (the unit's slug), `slug`, `name` and `classLevel` come from the file.
- **One topic per syllabus topic, in the file's order.** Use the same `slug` and `name`, and the same `exams`.
- `officialText`: split the syllabus `officialText` string ("JEE Main: … | JEE Advanced: …") into `{ jee_main, jee_advanced }`. Give each exam the topic carries, keep the text verbatim, and leave out an exam the topic doesn't have. Where the syllabus writes "JEE Advanced (implied by): X", store `"(implied by) X"`.
- `description`: 2–3 sentences on what the chapter covers and why it matters.

## Each topic

| Field | What |
|---|---|
| `difficulty` | 1–5 (JEE perspective) |
| `estimatedMinutes` | 30–120 |
| `prerequisites` | Slugs of earlier topics **in this chapter** only (may be empty) |
| `subtopics` | 2–4 `{ slug, name }` |
| `objectives` | 2–4, each starting with a verb ("Derive…", "Calculate…", "Distinguish…") |
| `misconceptions` | 2–4 real student errors |
| `keyFormulas` | 0–6 `{ latex, description }` (`latex` without `$`) |
| `lesson` | `title`, a one-paragraph `overview`, and `sections`: **at least 2 `concept`**, **1–2 `example`** (worked problem with full solution), **1 `check`** (MCQ, 4 options, `correctOptionId`, explanation) and **1 `summary`**. Section ids are kebab-case and unique in the topic |
| `notes` | Concept notes for revision: definitions, formulas, short derivations, sign conventions, common mistakes. About 250–450 words |
| `practice` | **Exactly 5 questions** (see below) |

Depth: a lesson takes about 15–25 minutes to read. Concept sections build the idea step by step, with the reasoning, not just results. Worked examples show every step and end with the answer and its unit.

## Questions

Every question has a `key`, `exams` (a subset of the topic's), `difficulty` (1–5), `estimatedSeconds` (60–240), a markdown `stem`, at least 2 `hints` (gentlest first), a full worked `solution`, and optionally `alternativeSolution` and `commonMistakes`.

- **Types:** `single_correct` (options exactly A, B, C, D in that order, one `correct`); `multiple_correct` (`correct: ["A", "C"]`, JEE Advanced style); `numerical` (`answer`, `tolerance` > 0, `unit`); `integer` (whole-number `answer`).
- **Practice mix per topic:** at least 3 `single_correct` and at least 1 `numerical` or `integer`, with difficulty spread from 2 to 4. A JEE Advanced-only topic may include one `multiple_correct`.
- **Distractors** come from real mistakes: a sign error, a forgotten factor of 2, a wrong unit conversion. Never use two options that are both defensible.
- **Numerical answers:** say in the stem how to round ("to two decimal places", "to the nearest integer"). Set `tolerance` to about 0.5% of the answer, or the rounding step if that is larger.
- **Keys:** kebab-case and globally unique. Practice: `<chapter-slug>-<short-topic>-p1` … `p5`. Chapter test: `<chapter-slug>-ct-q1` …
- **Original questions only.** Never label a question as being from a past JEE paper, and never copy one. Previous-year questions need verified source records, which these drafts don't have.

## Chapter test

`slug: "<chapter-slug>-chapter-test"`, `title: "Chapter Test: <Chapter name>"`, `durationMinutes: 45`, a short `description` and markdown `instructions`.

- **Section A — Single correct:** 10 questions, marking `{ correct: 4, incorrect: -1, unattempted: 0, partial: "none" }`.
- **Section B — Numerical value:** 5 `numerical`/`integer` questions, the same marking (JEE Main 2027: numerical answers also carry −1).
- If the chapter has JEE Advanced content, add **Section C — One or more correct:** 3 `multiple_correct` questions, marking `{ correct: 4, incorrect: -2, unattempted: 0, partial: "jee_advanced_multi" }`, and set `durationMinutes: 60`.
- Every question sets `topic` (a topic slug of this chapter). Together they cover every topic. Test questions are new (not practice questions) and lean harder: difficulty 2–5.

## Formula sheet

One markdown document: every key formula and constant of the chapter, grouped by topic under `##` headings, with a one-line meaning and the conditions for use. Add sign conventions and units where they trip students up.

## Markdown and LaTeX

- Inline `$…$`; display maths on its own lines between `$$` lines. No HTML, no images.
- Chemistry uses mhchem: `$\ce{H2SO4}$`, `$\ce{N2 + 3H2 <=> 2NH3}$`, `$\pu{298 K}$`.
- Units in maths: `$9.8\ \text{m/s}^2$`. Vectors: `$\vec{F}$`. Use only KaTeX-supported commands; the check renders every expression.
- A lesson section may include a `plot` (see `PlotSpec` in `types.ts`): mathjs `expr` in `x`, finite over `xDomain`. Use one only where a graph teaches something.

## Get it right

You are the subject expert of record until a human reviews this.

1. Solve every question from scratch before writing its options and answer.
2. **Check every number by computing it** (`node -e "console.log(…)"`), including the values distractors are built from. Confirm that exactly one option is correct for single-correct questions, and that every option you mark is correct for multiple-correct ones.
3. Check dimensions and units in each formula and answer.
4. Cut any question whose answer is ambiguous or depends on an unstated convention.

## Checks that must pass

```bash
npm run content:check -- --chapter content/<subject>/<chapter-slug>/index.ts
npx tsc --noEmit --strict --skipLibCheck --target es2022 --module esnext --moduleResolution bundler content/<subject>/<chapter-slug>/index.ts
```

The first prints `✓ <subject>/<slug> (N topics · N practice questions · N test questions)`. It covers structure, LaTeX, answer keys, prerequisites, plots and the syllabus match. The second typechecks your files.

Don't edit shared files: `content/index.ts`, `types.ts`, `validate.ts`, scripts, or other chapters. The chapter is registered after review of the batch.
