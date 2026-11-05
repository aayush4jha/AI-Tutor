# GURUKUL AI — Your Personal AI Coaching Institute

An AI-native JEE Main and JEE Advanced preparation platform: a dated one- or two-year course plan, a verified syllabus, narrated video lectures, reviewed lessons and notes, practice with worked solutions, timed tests with real JEE marking and detailed analysis, evidence-based mastery tracking, explained next-step recommendations, and an AI tutor that checks its arithmetic before answering. Includes a staff console for curriculum, content and question-bank workflows with separate review.

> **Status: Phase 1 (functional MVP).** One pilot chapter is open — Physics › *Motion in a Straight Line* (8 topics, 8 narrated lectures, 48 practice and 17 test questions). The full syllabus (93 chapters, 667 topics) is mapped to the official JEE Main 2027 and JEE Advanced 2026 documents and shown as *planned*. Pilot content, including the lecture scripts, was drafted with AI and checked automatically; **it has not been reviewed by a subject expert yet.** See the [launch gates](docs/10-implementation-plan.md#before-real-students-launch-gates).

## Quick start

Requires Node.js ≥ 20.9. No Docker or database install needed: development uses embedded PostgreSQL (PGlite) stored in `.data/`.

```bash
npm install
cp .env.example .env      # defaults work as-is
npm run setup             # migrate + seed (syllabus, pilot chapter, demo accounts) + lecture narration
npm run dev               # http://localhost:3000
```

`setup` renders lecture narration with the macOS `say` voice, which takes a few minutes the first time and is cached afterwards. On other systems (or with `TTS_PROVIDER=none`) lectures still play: the browser's own voice reads the script, or captions run on their own.

Demo accounts (password `GurukulDemo#2026` for all; demo environment only):

| Role | Email | Try |
|---|---|---|
| Student | `student@demo.gurukul.ai` | Dashboard → lesson → practice → chapter test → analysis |
| Educator | `educator@demo.gurukul.ai` | Admin → Lessons & notes → new draft → submit for review |
| Reviewer | `reviewer@demo.gurukul.ai` | Review and publish the educator's draft |
| Admin | `admin@demo.gurukul.ai` | Everything, including the audit log |

Or create your own student account at `/signup`. Use a date of birth under 18 to see the guardian-consent flow: in development, the consent email is printed to the server log, and the waiting page can generate the link.

## Enabling the AI tutor

Set `ANTHROPIC_API_KEY` in `.env` and restart. Without a key, the tutor shows a clear "not configured" state and everything else works. Models are configurable (`AI_MODEL_TUTOR`, default `claude-opus-5-5`; `AI_MODEL_FAST`, default `claude-haiku-5-5`), as is the per-student daily limit (`AI_DAILY_DOUBT_LIMIT`). Server-side refusal fallbacks are enabled. See [docs/09-ai-architecture.md](docs/09-ai-architecture.md), including the cost model.

## The course plan

Every student gets a dated plan from their first class to JEE Advanced: a two-year course (from Class 11), a one-year course (Class 12) or a dropper year. Classes run on 3 or 4 days a week. Other days hold practice, spaced revision and at least an hour of sport, and weekends bring tests, co-curricular time and rest. Topic tests follow each topic, chapter tests each chapter, and a monthly test closes every month. JEE classes pause for school exams, pre-boards and boards, and mocks fill the final months. Dates are estimates until the student enters their school's real ones. See [docs/11-course-plan.md](docs/11-course-plan.md).

## Video lectures

Each topic has a narrated lecture: a script of scenes and cues (narration, board reveals, pauses for in-lecture questions) in `content/physics/motion-in-a-straight-line/lectures/`, validated by `npm run content:check`. The board is drawn live from the script, so the same lecture renders in the player and as a video file.

- **Narration** is synthesised on the server into AAC and Opus audio with WebVTT captions and a cue-by-cue timeline, then cached by a hash of the voice and the narration text. Publishing a lecture queues its narration automatically.
- **Player:** captions, chapters, playback speed, transcript search, bookmarks, in-lecture questions that wait for an answer, keyboard shortcuts, and resume from where you stopped. Watching to 92% counts the topic as studied; it never counts as mastery evidence.
- **MP4 export** (Admin → Lessons, notes & lectures → *Export all videos*, or per lecture) records the board frame by frame with headless Chromium and muxes it with the narration, captions and chapters. Needs `npx playwright install chromium`.
- **Authoring.** While `npm run dev` is running, `/render/lecture/source/<topic-slug>` previews a script straight from its source file (development only), and `scripts/lectures-layout-check.ts` checks that every board fits. The E2E suite runs the same check on the published lectures.
- Rendering runs as background jobs. The dev and production servers process them in-process (`JOB_RUNNER=inline`, the default); set `JOB_RUNNER=off` and run `npm run worker` to use a separate process.

> **Voice licence.** The default voice (`TTS_PROVIDER=macos`) is the operating system's built-in speech, marked *development only*: Apple's licence does not cover distributing its output. Before real students, replace it with a licensed TTS provider or recorded narration; the player shows a notice while a dev-only voice is in use.

## Using real PostgreSQL

```bash
docker compose up -d
# in .env:
DATABASE_URL=postgres://gurukul:gurukul@localhost:5432/gurukul
npm run setup
```

The same migrations run against PGlite and PostgreSQL.

## Scripts

| Command | Does |
|---|---|
| `npm run dev` / `build` / `start` | Next.js development, production build, production server |
| `npm test` | Unit and integration tests (Vitest; each file gets a fresh in-memory Postgres) |
| `npm run e2e` | End-to-end tests (Playwright) against a production build on port 3200 with its own database |
| `npm run typecheck` / `lint` | TypeScript strict / ESLint |
| `npm run content:check` | Validates authored content: structure, LaTeX, answer keys, prerequisites, graphs |
| `npm run db:generate` | Generate a SQL migration after changing `src/server/db/schema.ts` |
| `npm run db:migrate` / `db:seed` / `db:reset` / `db:stats` | Apply migrations / seed / wipe and rebuild (dev only) / coverage report |
| `npm run lectures:render` | Render missing lecture narration directly (`--force` to redo, `--only <topic-slug>` for one). The dev server must be stopped |
| `npx tsx scripts/lectures-via-app.ts --base http://localhost:3000 [--export \| --reexport]` | The same, but through a running app's admin console; `--export` also records missing MP4s, `--reexport` re-records all of them (e.g. after a board-renderer change) |
| `npx tsx scripts/lectures-layout-check.ts [--only <topic-slug>]` | Checks every lecture board fits (nothing off the board or out of its column, no clipped or overlapping diagram labels), rendering straight from the source files through `npm run dev` |
| `npx tsx scripts/lectures-sync-via-app.ts --base http://localhost:3000 --note "…"` | Publishes edited lecture scripts to a running demo app through the review workflow (educator drafts, reviewer approves and publishes); unchanged lectures are skipped |
| `npm run worker` | Process background jobs (narration, video export) in a separate process |
| `npx tsx scripts/visual-tour.ts --base http://localhost:3000` | Drives the main flows and saves screenshots to `.data/tour/` |

First-time E2E setup: `npx playwright install chromium`. Stop `npm run dev` before `npm run db:reset` or `npm run lectures:render`: the embedded database is single-process, and both commands refuse to run while another process holds it.

## Project layout

```
content/            Authored curriculum (typed TS) + validator; syllabus JSON from official sources
docs/               Product, architecture, schema, design, security and AI documents
drizzle/            Generated SQL migrations
e2e/                Playwright journeys
scripts/            migrate, seed, reset, stats, content check, lecture rendering, worker, screenshots
src/app/            Routes: student app, exam, admin, API handlers
src/components/     Design-system primitives (ui/) and feature components
src/lib/            Isomorphic helpers (schemas, markdown/LaTeX checks, stats, formatting)
src/server/         Domain services: auth, curriculum, content, lectures, media, jobs, assessment, learning, tutoring, ai, governance, platform
tests/              Integration tests and test support
```

## What's verified

- **133 unit and integration tests** covering: the course planner (every chapter taught, no classes in exam seasons, tests after the classes they cover, re-planning, private plan tests), scoring (incl. JEE Advanced partial marking), the mastery model and its statistics, recommendations, auth and consent, practice, the full exam lifecycle (deadline, pinning, isolation), the content workflow (four-eyes review), the AI doubt pipeline with a scripted provider, data export and deletion (including lecture progress and bookmarks), and video lectures: script validation, captions, narration rendering and caching with a fake voice, the job queue's retries and backoff, frame planning, MP4 muxing (full-length audio, captions, chapters), media access control, progress and bookmarks.
- **9 Playwright tests** against the production build: a new student's course plan (ticks, class days, exam dates, calendar); sign-up → lecture → lesson → practice → dashboard; timed test with autosave and resume → analysis; educator → reviewer → publish → audit; access control; the AI-not-configured state; a narrated lecture (playback, captions, chapters, transcript search, bookmarks, an in-lecture question, resume); every lecture board fits on screen; the render page rejects missing, forged and expired tokens.

Not yet verified: live AI answer quality (no evaluation run against a real model yet) and subject-expert accuracy of the pilot content, including the lecture scripts.

## Documentation

Start at [docs/README.md](docs/README.md).
