# Implementation Plan

A phase is done when its **acceptance tests pass**, not when its screens look finished. Each milestone below lists the evidence that closes it.

## Phase 1 — Functional MVP (this repository)

| # | Milestone | Acceptance evidence | Status |
|---|---|---|---|
| M1 | Foundations: Next.js 16, Postgres schema and migrations, PGlite dev/test DB, env validation, design tokens | `npm run setup` on a clean machine; migrations apply to PGlite and Postgres | ✅ |
| M2 | Identity: sign-up/in/out, sessions, roles, age gate, guardian consent, onboarding | `tests/integration/auth.test.ts`; E2E sign-up → onboarding | ✅ |
| M3 | Curriculum: verified JEE Main 2027 / Advanced 2026 syllabus (93 chapters, 667 topics), per-exam mapping, browser, completion | Seed imports the syllabus file; `/learn` shows per-exam coverage | ✅ |
| M4 | Pilot chapter content: 8 lessons, 8 notes, formula sheet, 48 practice and 17 test questions, all passing automated checks | `npm run content:check`; `content/content.test.ts` | ✅ (expert review pending) |
| M5 | Learning surfaces: lesson viewer (progress, checks, graphs), notes, formulas, practice (hints, server checking, solutions) | E2E student journey | ✅ |
| M6 | Assessment: timed test, autosave and resume, server deadline, scoring incl. partial marking, analysis, reattempt | `scoring.test.ts`; `assessment.test.ts`; E2E chapter test | ✅ |
| M7 | Learning model: mastery with credible intervals, recommendations with reasons, dashboard | `mastery.test.ts`, `recommendations.test.ts`, `learner-data.test.ts` | ✅ |
| M8 | AI doubt solving: provider abstraction, streaming, calculator verification, retrieval grounding, quotas, flagging, image input | `doubts.test.ts` (scripted provider), `calculator.test.ts`; E2E not-configured state | ✅ (live-model evaluation pending) |
| M9 | Staff console: curriculum editing and audit, content and question versioning with separate review, audit log, flags | `content-workflow.test.ts`; E2E educator → reviewer → publish | ✅ |
| M10 | Privacy: data export, account deletion | `learner-data.test.ts` | ✅ |
| M12 | Course plan (pulled forward from Phase 3): one- and two-year programmes with daily routines, exam seasons, topic, chapter and monthly tests, mocks, ticks and re-planning | `planner.test.ts` (engine), `tests/integration/planner.test.ts`; E2E planner journey | ✅ (tests open as question banks fill) |
| M11 | Video lectures (pulled forward from Phase 3): 8 scripted pilot lectures; narration, captions and cue timeline rendered by background jobs; player with chapters, speed, transcript search, bookmarks, in-lecture questions and resume; MP4 export; lecture completion feeds "studied" and recommendations (never mastery) | `lecture-schema.test.ts`, `captions.test.ts`, `lectures.test.ts`; E2E lecture player and board-layout check | ✅ (licensed voice and expert review pending) |

**Current verification:** 133 unit/integration tests (Vitest, real Postgres via PGlite) and 9 end-to-end tests (Playwright against a production build) pass. TypeScript strict and ESLint are clean.

### Before real students: launch gates

These are outstanding for Phase 1 to count as *launchable* (not just functional). See [08-security-privacy-checklist.md](08-security-privacy-checklist.md).

1. **Subject-expert review of the pilot chapter** in the review workflow (every lesson, lecture script and question), replacing the demo-seed review records.
2. **Licensed narration voice** (TTS provider or recorded audio) replacing the development-only macOS voice, then re-render and re-export the lectures.
3. **Live AI evaluation.** Build the 50-doubt golden set for the pilot chapter, run it against the configured model, and record correctness, cost and latency.
4. **Legal review:** DPDP consent mechanism, children's-data exemptions, privacy notice and terms, retention policy, data residency.
5. **Production infrastructure:** managed Postgres (India region) with PITR; object storage; email provider (consent + password reset); Redis rate limiting; CSP; error monitoring; staff MFA; CI running `typecheck`, `lint`, `test`, `content:check`, `e2e`.
6. **Pilot with 20–50 students** for 4 weeks, measuring the PRD metrics before widening access.

## Phase 2 — AI Classroom

| # | Milestone | Acceptance evidence |
|---|---|---|
| P2.1 | Job dashboard on the existing Postgres-backed queue and worker | All job types visible with retry and cancel; queue depth alerting |
| P2.2 | Lesson-package generator → draft versions (never published automatically) | Generated drafts pass automated checks ≥ 90% of the time; 100% go through review |
| P2.3 | SymPy verification service + dimensional-analysis tool for the tutor | Golden-set correctness ≥ the Phase 1 baseline; every numeric answer is tool-checked |
| P2.4 | Classroom / Tutor / Coach modes with lesson context and session memory | Scripted-provider tests for each mode's behaviour; pilot students' qualitative ratings |
| P2.5 | Voice: speech-to-text and a licensed text-to-speech provider behind the existing interface | Hindi- and English-accented speech recognised on the evaluation clips; latency budget met |
| P2.6 | Misconception capture into the learner profile (evidence-linked) | Each stored misconception links to the answer that produced it |
| P2.7 | AI cost dashboard and per-feature budgets | Cost per weekly active learner visible and alerting |

## Phase 3 — Full academic platform

Complete reviewed content for all 93 chapters (prioritised by the JEE Main weighting each chapter typically carries and by prerequisite order). Also: lectures for every open chapter (the pipeline exists; add HLS and CDN delivery and Hindi narration), previous-year questions with verified sources, batches with shared plans and ranked monthly tests, flashcards, assignments, bookmarks and PDF export, and pgvector retrieval. **Exit criteria:** the curriculum audit shows zero blocking issues for every open chapter; ≥ 30 reviewed questions per topic.

## Phase 4 — Examination simulation

Full JEE Main and Advanced mocks from configurable presets; an offline-tolerant exam client; optional proctoring with consent, risk-based flags, a reviewer queue and appeals. **Exit criteria:** load test at 10× pilot concurrency with p95 save latency < 300 ms; zero lost answers in chaos tests (network drop, tab close, server restart).

## Phase 5 — Personalisation and scale

IRT-calibrated mastery validated against test outcomes; adaptive question selection; parent dashboard; subscriptions and entitlements; model routing by task; RLS; SLOs. **Exit criteria:** mastery predictions are calibrated (predicted vs actual accuracy within ±5 points per decile) on held-out test data.

## Working agreements

- Feature branches with CI; migrations reviewed like code; no direct production DB edits.
- Content changes go through the review workflow, even for staff.
- Any change to prompts, models or effort settings runs the AI evaluation first.
- Docs in `docs/` are updated in the same change as the behaviour they describe.
