# Prioritised Feature Backlog

Ordering principle: **close the learning loop first** (learn → practise → test → feedback → next step), then **deepen teaching** (AI classroom), then **widen content**, then **exam realism**, then **personalisation and scale**.

Priority: **P0** must-have for the phase · **P1** should-have · **P2** nice-to-have.
Status: **Built** (implemented and tested in this repository) · **Planned** (designed, not built).

## Phase 1 — Functional MVP

| ID | Feature | Pri | Status |
|---|---|---|---|
| F-101 | Landing page explaining product, honest content-availability statement | P0 | Built |
| F-102 | Sign-up / sign-in / sign-out, scrypt hashing, DB sessions, rate limiting | P0 | Built |
| F-103 | Age gate + guardian consent for under-18s (email link; console transport in dev) | P0 | Built |
| F-104 | Onboarding profile (class, exam, year, level, hours, language, weak subjects) | P0 | Built |
| F-105 | Syllabus browser with Main/Advanced tags and availability states | P0 | Built |
| F-106 | Syllabus completion shown separately for JEE Main and JEE Advanced | P0 | Built |
| F-107 | Pilot chapter: *Motion in a Straight Line* — 8 topics, lessons, notes, formula sheet, practice, chapter test | P0 | Built |
| F-108 | Lesson viewer: sections, KaTeX, SVG plots, worked examples, knowledge checks, resume | P0 | Built |
| F-109 | AI doubt solver: text + image, answer modes, streaming, grounding, calculator verification, sources, quotas | P0 | Built |
| F-110 | Practice workspace: hints, server-side checking, solutions, attempt history | P0 | Built |
| F-111 | Timed chapter test: palette, mark for review, autosave, resume, server deadline, auto-submit | P0 | Built |
| F-112 | Scoring engine: single/multiple/numerical/integer; negative + JEE Advanced partial marking | P0 | Built |
| F-113 | Test analysis: sections, topics, time, mistake categories, solutions, remediation, reattempt | P0 | Built |
| F-114 | Mastery estimation with credible interval and evidence count | P0 | Built |
| F-115 | Rule-based next-step recommendations with reasons | P0 | Built |
| F-116 | Student dashboard from real data, with empty states | P0 | Built |
| F-117 | Admin: curriculum editing + curriculum audit | P0 | Built |
| F-118 | Admin: versioned lesson/notes workflow with separate reviewer, preview and automated checks | P0 | Built |
| F-119 | Admin: question bank (filter, paginate, version, review, publish) | P0 | Built |
| F-120 | Audit log for consequential changes | P0 | Built |
| F-121 | Flag an AI answer → admin review queue | P1 | Built |
| F-122 | Export my data / delete my account | P1 | Built |
| F-123 | Password reset by email | P1 | Planned (needs email provider) |
| F-124 | End-to-end browser tests (Playwright) for critical flows | P1 | Built |

## Phase 2 — AI Classroom

| ID | Feature | Pri | Status |
|---|---|---|---|
| F-201 | Lesson package generator (outline, script, boards, examples, checks) → draft versions | P0 | Planned |
| F-202 | Background job runner (Postgres-backed queue) + job dashboard | P0 | Partly built — queue with retries, backoff and stale-lock recovery, in-process runner and `npm run worker`; job status shown per lecture in the admin console. No general job dashboard yet |
| F-203 | Structured Classroom mode: teacher-paced lesson with interruptions | P0 | Planned |
| F-204 | Personal Tutor mode with lesson context and session memory | P0 | Planned |
| F-205 | Problem-Solving Coach mode (hint ladder, mistake diagnosis) | P0 | Planned |
| F-206 | Teaching personalities as strategy configs (conceptual, advanced, numerical, revision, patient) | P1 | Planned |
| F-207 | Voice input (speech-to-text) and narrated output (text-to-speech) behind provider interfaces | P1 | Partly built — TTS interface with a development-only macOS voice for lecture narration; no licensed provider or speech-to-text yet |
| F-208 | Symbolic verification service (SymPy) + unit/dimension checker as tutor tools | P0 | Planned |
| F-209 | Misconception capture from tutoring into the learner profile (evidence-based) | P1 | Planned |
| F-210 | AI usage and cost dashboard for admins | P1 | Planned |

## Phase 3 — Full Academic Platform

| ID | Feature | Pri | Status |
|---|---|---|---|
| F-301 | Complete reviewed curriculum for Physics, Chemistry, Mathematics | P0 | Planned |
| F-302 | Recorded lecture pipeline (slides + narration + captions), player with bookmarks, transcript search | P0 | Built for the pilot chapter — 8 scripted lectures; narration, captions, chapters, speed, bookmarks, transcript search, in-lecture questions, resume; MP4 export. Remaining: licensed voice, expert review of scripts, HLS/CDN delivery, Hindi narration |
| F-303 | Full question bank (≥ 30 reviewed questions per topic) | P0 | Planned |
| F-304 | Previous-year questions with verified source metadata | P0 | Planned |
| F-305 | Study planner: complete plan, weekly plan, daily tasks, re-planning when behind | P0 | Built — dated one- and two-year plans (classes 3–4 days a week, daily routine with practice, revision, sport, co-curricular and sleep), school/board/JEE exam seasons, topic, chapter and monthly tests, mocks, ticks, re-planning. See [11-course-plan.md](11-course-plan.md) |
| F-305a | Batches: a shared plan and common monthly tests with ranks | P1 | Planned |
| F-306 | Spaced revision schedule + flashcards | P0 | Partly built — the plan schedules spaced revision (1, 7 and 30 days after each topic); flashcards not built |
| F-307 | Assignments and homework | P1 | Planned |
| F-308 | Bookmarks, annotations, PDF export of notes | P1 | Planned |
| F-309 | Semantic retrieval (pgvector) alongside full-text search | P1 | Planned |
| F-310 | Diagnostic assessment across the syllabus at onboarding | P0 | Planned |

## Phase 4 — Examination Simulation

| ID | Feature | Pri | Status |
|---|---|---|---|
| F-401 | Full JEE Main and JEE Advanced mock tests with official-pattern presets | P0 | Planned |
| F-402 | Paper-level analytics (percentile *bands* with uncertainty, never guaranteed ranks) | P1 | Planned |
| F-403 | Optional proctoring: consent, camera check, focus-loss events, risk flags, reviewer queue, appeals | P1 | Planned |
| F-404 | Offline-tolerant exam client (local journal + replay on reconnect) | P1 | Planned |

## Phase 5 — Personalisation and Scale

| ID | Feature | Pri | Status |
|---|---|---|---|
| F-501 | Bayesian knowledge tracing / IRT-calibrated mastery, validated against test outcomes | P0 | Planned |
| F-502 | Adaptive question selection | P0 | Planned |
| F-503 | Parent dashboard (consented, summary-level, no private conversations) | P0 | Planned |
| F-504 | Subscriptions and configurable entitlements | P0 | Planned |
| F-505 | Model routing by task complexity, response caching, cost optimisation | P0 | Planned |
| F-506 | Postgres row-level security as defence in depth | P1 | Planned |
| F-507 | Observability: tracing, SLOs, load tests before launches | P0 | Planned |
| F-508 | Hindi/Hinglish authored content | P2 | Planned |
