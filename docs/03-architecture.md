# Application Architecture

**Shape:** a modular monolith. One Next.js (App Router) TypeScript application with server-rendered pages, server actions and streaming route handlers, over PostgreSQL. Domain logic lives in framework-independent service modules with explicit boundaries, so pieces can be extracted into services when load or team structure justifies it, and not before.

## 1. System context

```mermaid
flowchart LR
  student([Student]) --> web
  staff([Educator / Reviewer / Admin]) --> web
  guardian([Guardian]) -->|consent link| web
  subgraph app[Next.js application]
    web[Pages · Server Actions · Route Handlers]
    svc[Domain services<br/>src/server/*]
    ai[AI gateway<br/>providers · tools · guardrails]
    web --> svc --> db[(PostgreSQL)]
    svc --> ai
    svc --> store[(Object storage<br/>uploads · lecture media)]
    svc --> queue[(Job queue<br/>background_jobs)]
    queue --> jobs[Job runner<br/>in-process or npm run worker]
    jobs --> media[Media pipeline<br/>TTS · ffmpeg · headless Chromium]
    media --> store
  end
  ai -->|HTTPS| llm[LLM provider<br/>Anthropic Claude]
  svc -.->|later| email[Email provider]
```

## 2. Technology choices

| Concern | Choice | Why |
|---|---|---|
| Web framework | **Next.js 16 (App Router), React 19, TypeScript** | One language end to end; server components keep data access on the server; streaming built in |
| Styling | **Tailwind CSS 4** with CSS-variable design tokens | Consistent tokens, light/dark themes, no runtime CSS-in-JS |
| Maths rendering | **KaTeX** via `remark-math` + `rehype-katex` | Fast and server-renderable; the same parser powers the content validator |
| Database | **PostgreSQL** (any managed provider: Supabase, Neon, RDS) | Relational integrity for curriculum, versions and attempts; JSONB where shape varies; full-text search |
| ORM / migrations | **Drizzle ORM + drizzle-kit** | SQL-first, typed, generated SQL migrations checked into `drizzle/` |
| Local and test DB | **PGlite** (embedded Postgres via WASM) | `npm run setup && npm run dev` works with no Docker; tests run on real Postgres semantics in memory |
| Auth | **First-party sessions** (scrypt, hashed session tokens, httpOnly cookies) | See ADR-004 |
| Validation | **Zod** at every trust boundary | Shared schemas for forms, actions, AI tool inputs and content |
| AI | **Provider-agnostic gateway**; first adapter is Anthropic Claude (`@anthropic-ai/sdk`) | See [09-ai-architecture.md](09-ai-architecture.md) |
| Maths verification | **mathjs** (Phase 1), SymPy service (Phase 2) | Deterministic numeric checks available to the tutor as a tool |
| Testing | **Vitest** (unit + PGlite-backed integration), **Playwright** (journeys) | Fast; real SQL in tests |
| Background jobs | **Postgres table** claimed with `FOR UPDATE SKIP LOCKED` | Durable, transactional with the data it changes; no extra infrastructure. See ADR-010 |
| Media | **ffmpeg-static** (audio and video encoding), **playwright-core** (frame capture), TTS behind a `SpeechSynthesizer` interface | A pinned ffmpeg build behaves the same everywhere; the lecture board is the same React component in the player and the video |

Deliberately **not** in Phase 1: Redis, a separate message broker, microservices, a vector database, a separate API server. Each has a trigger condition in §8.

## 3. Architecture decisions (ADR summaries)

**ADR-001 Modular monolith in Next.js rather than Next.js + FastAPI.** The Phase 1 workload is CRUD, assessment logic and streaming LLM calls, all well served by Node. A second runtime would double deployment, auth and type-sharing costs. A Python service is added only where Python is clearly superior: symbolic maths (SymPy) and media rendering (Manim) in Phase 2, both behind interfaces.

**ADR-002 PostgreSQL as the single source of truth.** Curriculum hierarchies, versioned content, pinned test questions and per-student attempts are deeply relational. JSONB holds kind-specific bodies (lesson sections, marking schemes) validated by Zod. Postgres full-text search covers Phase 1 retrieval.

**ADR-003 PGlite for development and tests.** `DATABASE_URL=pglite://.data/pglite` runs real Postgres in-process, with the same migrations as production. Tests use `pglite://memory`, so every test suite gets a fresh, migrated database in milliseconds. Production uses `postgres://` (node-postgres pool). `docker-compose.yml` offers a production-like local Postgres.

**ADR-004 First-party session authentication.** *Alternatives:* Supabase Auth (couples us to one vendor before we've chosen hosting), Auth.js (credentials flow is second-class), hosted identity such as Clerk (cost per MAU and data residency questions for minors' data). *Decision:* a small, audited implementation following OWASP guidance: scrypt (N=2¹⁵, r=8, p=3) password hashes; 256-bit random session tokens stored only as SHA-256 hashes; `httpOnly`, `Secure`, `SameSite=Lax` cookies; 30-day sliding expiry; server-side session revocation. OAuth providers (Google) can be added on the same session model. *Revisit* if we adopt Supabase for hosting.

**ADR-005 Authorization in the service layer, with tests.** Every read and write of student-owned data goes through a service that takes the authenticated user and scopes the query by `user_id`. Role checks use a permission map (`src/server/auth/permissions.ts`), never UI visibility. Integration tests assert cross-student isolation. Postgres row-level security is planned as defence in depth (F-506). It is not a substitute.

**ADR-006 Versioned, reviewed content.** Lessons, notes and questions are *items* with immutable *versions* (`draft → in_review → approved → published → archived`). Exactly one published version per item is enforced by a partial unique index. A reviewer cannot approve their own version (`REQUIRE_SEPARATE_REVIEWER`). Tests reference pinned question versions, so edits never alter historical results.

**ADR-007 AI behind a gateway.** Product code depends on `AiProvider` interfaces, not vendor SDKs. The gateway owns model routing, tool execution, quotas, usage metering and failure handling. Swapping or adding a provider is an adapter, not a rewrite.

**ADR-008 Server-authoritative assessment.** The server records `deadline_at` when a test starts. Saves after the deadline (plus a 5-second network grace) are rejected. An expired attempt is finalised on next access. Answer keys never reach the browser before submission.

**ADR-009 Lectures are scripts, not videos.** A lecture is authored as structured data (scenes, board items, narration cues), validated like any other content and reviewed through the same workflow. Everything a student sees is derived from it: narration audio and captions are synthesised from the cues; the board is drawn by a pure React function of *(scene, cue, time into cue)*; the MP4 is that same function captured frame by frame and muxed with the audio. Consequences: a typo fix is a text edit and a re-render, not a re-shoot; transcripts and search come free; the player works without any rendered media (browser voice or captions only); and the video can never drift from the interactive version. Because the canvas is fixed (1280×720), fit is testable: a browser-side layout check flags anything drawn off the board or out of its column and any clipped or overlapping diagram labels, both while authoring and in the E2E suite. *Rejected:* Manim or slide decks rendered to video (two sources of truth, no interactivity), AI video generation (unverifiable maths on screen).

**ADR-010 Postgres-backed job queue.** Rendering is slow (minutes) and must survive restarts. Jobs are rows in `background_jobs`, claimed atomically with `FOR UPDATE SKIP LOCKED`, retried with exponential backoff, and reclaimed if a worker dies mid-job. The runner is in-process by default (one less thing to deploy); `JOB_RUNNER=off` plus `npm run worker` moves it to its own process. *Revisit* (pg-boss or a managed queue) when job volume or job types grow beyond media rendering.

## 4. Module boundaries

```
src/
  app/                      Routes only: pages, layouts, server actions, route handlers.
                            Parse input → call a service → render. No SQL here.
  components/               Presentational + client components (ui/ = design system primitives).
  lib/                      Pure, isomorphic helpers (formatting, markdown/maths checks, plotting).
  server/
    platform/               env, logger, rate limiting, errors, time
    db/                     schema, connection, migrations
    auth/                   passwords, sessions, permissions, current-user helpers
    curriculum/             subjects, units, chapters, topics, syllabus mappings, audit
    content/                content items/versions, review workflow, search index
    assessment/             questions, scoring engine, practice, tests, attempts, analysis
    learning/               mastery model, learning events, recommendations, dashboard read models
    tutoring/               doubt sessions, AI orchestration, retrieval, uploads
    ai/                     provider interface, Anthropic adapter, tools (calculator), pricing
    governance/             audit log, data export, account deletion
content/                    Authored curriculum (typed TS), validator, syllabus JSON
drizzle/                    Generated SQL migrations
scripts/                    migrate, seed, reset, content check
```

**Dependency rules.** `app → server/* → db`. Domain modules may call each other's exported functions (for example `assessment` calls `learning.recordEvidence`) but never each other's tables directly. `lib/` imports nothing from `server/`. Client components import only from `components/` and `lib/`. Modules that touch cookies or headers import `server-only`.

## 5. Key request flows

**Page render (server component).** The proxy refreshes the session cookie and forwards the requested path (for post-login redirects) → the layout resolves the current user (`getCurrentUser`, cached per request) → redirects if unauthenticated, onboarding is incomplete, or guardian consent is pending → the page calls read services → HTML streams to the browser.

**Mutation (server action).** Next.js verifies the action's origin → the action validates input with Zod → calls a service with the current user → the service authorises, writes in a transaction and writes the audit log or learning event → the action returns a typed result and revalidates paths.

**Doubt (streaming route handler).** `POST /api/doubts` (multipart) → auth, rate limit, daily quota → store upload (validated by magic bytes) → create session and user message → retrieve published content (full-text search) → AI orchestrator streams from the provider and runs calculator tool calls → events stream to the client as NDJSON → the assistant message, verification records, sources and usage are persisted. If the client disconnects, the orchestrator still persists what was generated.

**Test attempt.** Start (idempotent: resumes an in-progress attempt) → the exam client renders from server state → each change is autosaved (debounced) with time-on-question deltas → submit, or deadline expiry, triggers scoring in a transaction → mastery updated → analysis page.

## 6. Cross-cutting concerns

- **Errors.** Services throw typed `AppError`s (`NOT_FOUND`, `FORBIDDEN`, `VALIDATION`, `CONFLICT`, `RATE_LIMITED`, `UNAVAILABLE`). Actions and handlers map them to user-safe messages. Unexpected errors are logged as structured JSON and shown as a generic message with Next's error digest as a reference, never swallowed. The app and the student area have `error.tsx` boundaries, and there is a global `not-found.tsx`; every student route also has a `loading.tsx` skeleton.
- **Time.** All timestamps are stored as `timestamptz` (UTC) and shown in the student's local time zone. Test timing is server-authoritative.
- **Configuration.** Environment variables are validated at boot (`src/server/platform/env.ts`). Secrets never reach client bundles.
- **Logging.** Structured JSON logs with no request bodies or PII. AI usage is recorded per call (tokens, model, latency, estimated cost).
- **Rate limiting.** An in-memory fixed-window limiter (single instance) behind an interface. Redis is the planned implementation when running more than one instance.

## 7. Environments and deployment

| Environment | Database | AI | Notes |
|---|---|---|---|
| Local | PGlite on disk, or Docker Postgres | Optional key | `DEMO_MODE=true`, seeded demo accounts |
| Test (CI) | PGlite in memory | Scripted fake provider | `npm test` |
| Staging / Production | Managed Postgres in an Indian region (e.g. Mumbai `ap-south-1`) | Real provider | Node runtime (Vercel, Fly.io, Render or container). Uploads go to object storage (S3/R2/Supabase Storage) through the storage interface. Daily backups with point-in-time recovery. |

## 8. Scaling path (with triggers)

| When | Add |
|---|---|
| More than one app instance | Redis for rate limits and short-lived caches |
| Many job types or high job volume | pg-boss or a managed queue; dedicated worker processes (`npm run worker` already exists) |
| Lecture traffic beyond a single server | Object storage + CDN for lecture media, HLS packaging for adaptive bitrate, render workers on separate machines |
| Retrieval quality limits from full-text search | pgvector embeddings in the same database |
| Reporting load affects the primary | Read replica for analytics; nightly aggregates |
| Distinct scaling or team ownership | Extract the AI gateway / rendering into separate services |
