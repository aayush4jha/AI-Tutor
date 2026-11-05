# Sitemap and Navigation

Two areas share one codebase: the **student app** and the **staff console** (`/admin`). Every route checks the role and the student's consent and onboarding state on the server. Hiding a link is never the access control.

## Public

| Route | Page |
|---|---|
| `/` | Landing page (live counts of open chapters, a real worked example) |
| `/login`, `/signup` | Authentication (demo credentials shown only in a non-production demo environment) |
| `/consent/[token]` | Guardian consent: what is collected and why → approve or decline |

## Gated onboarding

| Route | Shown when |
|---|---|
| `/consent-pending` | Student under 18 whose guardian hasn't approved (or declined) |
| `/onboarding` | Signed in, consent satisfied, profile not yet completed |

## Student app (sidebar on desktop, bottom tabs on mobile)

```
Today        /dashboard
Learn        /learn                                    syllabus, filter: ?exam=jee_main|jee_advanced
               /learn/[subject]
               /learn/[subject]/[chapter]              topics (studied status, "Watch · N min"), chapter test, formula sheet
               /learn/[subject]/[chapter]/formulas
               /learn/[subject]/[chapter]/[topic]      lesson         ┐
               /learn/[subject]/[chapter]/[topic]/lecture             │
               /learn/[subject]/[chapter]/[topic]/notes               │ topic tabs
               /learn/[subject]/[chapter]/[topic]/practice?q=<id>     ┘
My plan      /planner                                 today's routine (?day=), the week, course phases, key dates, progress, re-plan
               /planner/calendar?month=YYYY-MM         month view: classes by subject, tests, exams and holidays
               /planner/settings                       programme, class days and times, exam and holiday dates
Ask a doubt  /doubts                                   new conversation (?questionId=&topicId= to discuss a question)
               /doubts/[sessionId]
Tests        /tests
               /tests/[testId]                         instructions, marking, start / resume
               /tests/attempts/[attemptId]             analysis
             /exam/[attemptId]                         full-screen exam (outside the app shell)
My progress  /progress                                 mastery table + "How mastery is calculated" (#method)
Settings     /settings                                 profile, account, theme, data export, delete account
```

Mobile shows five tabs (Today, Plan, Learn, Doubts, Tests); Progress is reached from Today, Settings from the mobile header.

## Staff console (`/admin`, role-filtered sidebar)

| Route | Roles | Purpose |
|---|---|---|
| `/admin` | educator, reviewer, admin | Review queues, curriculum health, AI usage |
| `/admin/curriculum` | all staff (edit: educator, admin) | Syllabus tree, chapter availability, curriculum audit |
| `/admin/curriculum/[chapterId]` | all staff (edit: educator, admin) | Topic metadata and prerequisites |
| `/admin/content`, `/admin/content/[itemId]` | all staff | Lessons, notes, formula sheets and lectures with version history; bulk *Render missing narration* / *Export all videos* |
| `/admin/content/versions/[versionId]` | all staff | Edit draft (author) · review (reviewer, not the author) · publish. Lectures add a preview player, the script editor and a media card (render narration, export MP4, job status) |
| `/admin/questions`, `/admin/questions/[questionId]?version=` | all staff | Question bank: filter, paginate, edit, review, publish |
| `/admin/flags` | reviewer, admin | AI answers reported by students |
| `/admin/audit` | admin | Append-only audit log |

## API (route handlers)

| Route | Method | Purpose |
|---|---|---|
| `/api/doubts` | POST (multipart) | Start a doubt; streams NDJSON events |
| `/api/doubts/[sessionId]` | POST (multipart) | Follow-up in a conversation; streams NDJSON |
| `/api/uploads/[id]` | GET | Owner-only image download (sandboxed, no sniffing) |
| `/api/lectures/media/[assetId]/[file]` | GET | Lecture `audio` (AAC), `audio-webm` (Opus), `captions` (WebVTT) or `video` (MP4, `?download=1` to save). Range requests supported. Published media for any signed-in user; draft media for staff only |
| `/api/lectures/progress` | POST | Lecture resume position (students only; sent with `keepalive` so leaving the page still saves) |
| `/api/me/export` | GET | Download all of the signed-in user's data as JSON |
| `/api/health` | GET | Liveness and database reachability |

Everything else (lesson progress, lecture bookmarks and in-lecture answers, practice answers, test autosave and submit, workflow actions, render requests) uses server actions, which carry Next.js's origin check. The proxy additionally rejects cross-origin non-GET requests to `/api`.

## Internal

| Route | Purpose |
|---|---|
| `/render/lecture/[versionId]?token=` | Bare lecture stage used by the MP4 exporter's headless browser. Requires a short-lived HMAC token signed with `APP_SECRET` for that version; no session, not linked anywhere |
| `/render/lecture/source/[topic]` | **Development only** (404 in production builds): the same stage rendered from the lecture's source file, for authoring and `scripts/lectures-layout-check.ts` |

## Redirect rules

- Signed out → `/login?next=<requested path>`; after login, back to that path (relative paths only).
- Staff visiting student pages → `/admin`. Students visiting `/admin` → `/`.
- An expired in-progress test is finalised on the next read (exam page, analysis or dashboard) and opens as an analysis.

## Planned (later phases)

`/classroom/[lessonId]` (P2 live AI classroom) · `/revision` (P3) · `/mocks` (P4) · `/parent` (P5) · `/admin/studio` (P2 lesson generation) · `/admin/jobs` (P2, a general job dashboard; lecture jobs already show on the content pages) · `/admin/usage` (P2 cost dashboard).
