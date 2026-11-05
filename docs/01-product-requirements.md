# Product Requirements — GURUKUL AI

**Working name:** GURUKUL AI (configurable via `APP_NAME`) · **Tagline:** Your Personal AI Coaching Institute
**Status:** v0.1, first release scope · **Last updated:** 2026-10-28

---

## 1. Summary

GURUKUL AI is an AI-native coaching institute for JEE Main and JEE Advanced. It combines a structured Physics–Chemistry–Mathematics curriculum, lessons, notes, practice, tests, an always-available AI tutor and evidence-based progress tracking into **one loop**: every activity produces evidence, and the evidence decides what the student should do next.

It is not a video marketplace, a question dump or a chatbot with an avatar. The unit of value is *a student who understands more and solves better this week than last week*.

## 2. Problem

1. **Access.** High-quality classroom coaching is costly and concentrated in a few cities. Many capable students prepare alone.
2. **Structure.** Self-studying students lack a calendar, a sequence, feedback on their mistakes and someone holding them accountable.
3. **Fragmentation.** Existing online options are usually a video library, a question bank or a generic chatbot. They rarely connect *diagnosis → teaching → practice → testing → next step*.
4. **Trust.** General-purpose AI tutors produce fluent but wrong physics and mathematics. In exam preparation a confident wrong answer does more damage than no answer.

## 3. Target users

| Segment | What they need most | Product implication |
|---|---|---|
| Class 11 starter | Foundations, a sequence, habit formation | Curriculum order, prerequisites, gentle difficulty ramp |
| Class 12 (with boards) | Time efficiency, revision | Daily plan sized to available hours; revision tools |
| Dropper / repeater | Weakness repair, full mocks, discipline | Diagnostics, mistake analysis, accountability |
| JEE Main percentile target | Breadth, speed, accuracy | Main-tagged content, timed practice |
| JEE Advanced rank target | Depth, multi-concept problems | Advanced-tagged questions, partial-marking practice |
| Cost-constrained student | Free/low-cost path, low bandwidth | Text-first lessons; video optional; generous free tier |
| Parent / guardian | Visibility without surveillance | Consent flow now; summary dashboard later (Phase 5) |

Onboarding captures class, target exam, target year, self-assessed preparation level, daily study hours, language preference and weaker subjects. These drive recommendations and are editable in Settings.

## 4. First release (Phase 1) — goals and non-goals

**Goal:** a real student can complete the loop end to end on a reviewed pilot curriculum (Physics → Kinematics → *Motion in a Straight Line*), with real persistence and access control:

1. Create an account and complete onboarding (with guardian consent if under 18).
2. Choose a target exam (JEE Main, or Main + Advanced).
3. Browse the full syllabus and see what content is available versus planned.
4. Open a published lesson with equations, graphs, worked examples and knowledge checks.
5. Read concept notes and the chapter formula sheet.
6. Ask a genuine doubt (text, optionally with a photo) and receive a contextual, verified-where-possible AI explanation.
7. Practise topic questions with hints and worked solutions.
8. Take a timed chapter test with server-side timing and autosave.
9. Receive accurate scoring (including negative and JEE Advanced partial marking) and a detailed analysis.
10. See real progress on the dashboard (lesson completion, mastery with uncertainty, test history).
11. Receive a next-step recommendation that explains *why*.

Educators and reviewers can manage the pilot curriculum, edit lessons and questions as new versions, review and publish them, and see an audit trail.

**Non-goals for Phase 1:** rendered video lectures, voice tutoring, the parent dashboard, proctoring, payments, full-length mocks, mobile apps, complete content for every chapter. These are planned in later phases (see [10-implementation-plan.md](10-implementation-plan.md)).

## 5. Product principles

1. **Verified before visible.** Students see only reviewed, published content. AI drafts never silently replace approved material. Every published item records its provenance and reviewer.
2. **Evidence over activity.** Mastery comes from graded work, never from time spent watching or reading. Every mastery estimate states how much evidence it rests on.
3. **Always a clear next step.** The dashboard answers "what should I do now?" first, and explains the reason.
4. **Honest about gaps.** Planned content is labelled as planned. AI uncertainty is stated, not hidden. No guaranteed ranks, no fabricated statistics, no predicted papers sold as real ones.
5. **Calm by design.** No streak anxiety, leaderboards or notification spam. Gamification only where it demonstrably helps learning.
6. **Private by default.** Students are mostly minors. Collect the minimum, explain why, and never expose one student's data to another person without authorisation.

## 6. Phase 1 requirements

Priorities: **P0** = required for the first release; **P1** = in Phase 1 if capacity allows.

| ID | Requirement | Acceptance criteria | Pri |
|---|---|---|---|
| AUTH-1 | Email + password sign-up, sign-in, sign-out | Passwords hashed with scrypt; sessions in httpOnly cookies; generic error on bad credentials; rate-limited | P0 |
| AUTH-2 | Age gate and guardian consent | DOB at sign-up; under-18 accounts blocked until a guardian approves via emailed link (console transport in development) | P0 |
| ONB-1 | Onboarding profile | Class, exam target, year, level, daily hours, language, weak subjects; validated; editable later | P0 |
| CUR-1 | Syllabus browser | Subject → unit → chapter → topic, with JEE Main/Advanced tags and availability (available / in development / planned) | P0 |
| CUR-2 | Syllabus completion per exam | Separate completion for JEE Main and JEE Advanced, computed from the student's completed lessons | P0 |
| LES-1 | Lesson viewer | Ordered sections; KaTeX maths; SVG graphs; worked examples with hidden solutions; knowledge checks; progress saved; resume | P0 |
| MAT-1 | Notes and formula sheet | Per-topic concept notes and a chapter formula sheet; print-friendly | P0 |
| DBT-1 | AI doubt solving | Text and image input; optional topic context; six answer modes; streamed; grounded in published content; calculator verification recorded and shown; related material links; daily quota; graceful "not configured" and error states | P0 |
| DBT-2 | Report an AI answer | Students flag a wrong or unhelpful answer; flagged answers appear in the admin review queue | P1 |
| PRC-1 | Topic practice | One question at a time; progressive hints; server-side checking; full solution after answering; attempts recorded | P0 |
| TST-1 | Timed chapter test | Instructions; server deadline; palette with five states; mark for review; autosave; resume after refresh; auto-submit at deadline; submit confirmation | P0 |
| TST-2 | Scoring and analysis | Configurable section marking (+/−, partial); score, accuracy, per-topic and per-section breakdown, time per question, mistake categories, solutions, remedial links, reattempt | P0 |
| LRN-1 | Mastery model | Per-topic estimate with a credible interval and evidence count, from practice and test responses only; transparent level criteria | P0 |
| LRN-2 | Next-step recommendations | Ranked, rule-based, each with a human-readable reason | P0 |
| DSH-1 | Student dashboard | Next step, continue learning, mastery by topic, recent tests, weekly activity — all from real data, with empty states | P0 |
| ADM-1 | Curriculum management | Edit topic metadata, availability and prerequisites; curriculum audit (missing content, assessments, broken prerequisites) | P0 |
| ADM-2 | Content workflow | Draft → in review → approved → published; versioned; separate reviewer enforced; preview; automated checks (schema, LaTeX) | P0 |
| ADM-3 | Question management | Paginated, filterable bank; edit as a new version; review; publish; tests pin versions | P0 |
| ADM-4 | Audit log | Every consequential change recorded with actor, before and after | P0 |
| PRV-1 | Data rights | Students can export their data and delete their account | P1 |

## 7. Success metrics

Targets are hypotheses to validate in the pilot. They are not commitments.

| Area | Metric | Initial hypothesis |
|---|---|---|
| Activation | Sign-ups who complete onboarding **and** one lesson within 48 h | ≥ 50% |
| Engagement | Weekly active learners with ≥ 3 study days | ≥ 40% of activated |
| Learning | Median change in topic mastery estimate after practice on a weak topic | Positive, with interval reported |
| Learning | Score on reattempt vs first attempt of the chapter test (same student) | Improvement in ≥ 60% of reattempts |
| Quality | Flagged AI answers confirmed wrong by a reviewer, per 1,000 doubts | Measured, then driven down |
| Quality | Content defects found after publication, per 100 items | Measured, then driven down |
| Cost | AI inference cost per weekly active learner | Tracked from `ai_usage_events` from day one |

Correlation between platform use and exam results will not be claimed as causation. Rank or score improvement claims require a pre-registered evaluation.

## 8. Assumptions, risks and open questions

| # | Item | Mitigation / next step |
|---|---|---|
| R1 | **Expert review is the throughput bottleneck.** Every syllabus topic needs reviewed lessons, notes and 30+ questions. | AI-drafted content with expert review (Phase 2 studio); measure reviewer minutes per item; recruit subject reviewers early. |
| R2 | **AI answers can be wrong.** | Retrieval grounding, calculator verification, verified-solution anchoring, uncertainty language, flagging loop, and an evaluation set before any model or prompt change. |
| R3 | **Children's data (DPDP Act 2023 and Rules).** Most users are under 18. The Act requires verifiable parental consent and restricts tracking or behavioural monitoring of children. | Consent gate built in Phase 1. **Legal review required** on how the exemptions apply to an online coaching platform, on data residency and on retention before public launch. No advertising, no third-party trackers. |
| R4 | **Syllabus drift.** NTA and the organising IIT publish yearly syllabi. | Syllabus versions per exam and year in the database; curriculum audit flags unmapped topics; annual review checklist. See [research/syllabus-verification.md](research/syllabus-verification.md). |
| R5 | **Previous-year questions and copyright.** | PYQs only with a verified source reference; solutions written in-house; no third-party coaching material without a licence. |
| R6 | **Unit economics.** Frontier-model tutoring is expensive at Indian price points. | Usage metering from day one, quotas, prompt caching, model routing by task, cached lesson content. See [09-ai-architecture.md §8](09-ai-architecture.md#8-cost-model). |
| R7 | **Proctoring and privacy.** | Proctoring is opt-in per assessment, risk-flag based, with consent and an appeal path (Phase 4). |
| Q1 | Pricing and free-tier limits | Decide after measuring cost per active learner in the pilot. |
| Q2 | Hindi and Hinglish content | The AI tutor honours language preference now. Authored content is English-only until reviewers for other languages exist. |
