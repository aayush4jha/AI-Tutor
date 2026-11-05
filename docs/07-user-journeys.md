# Key User Journeys

Each journey lists the path, what the system does, what "success" means, and the edge cases that must not break it. Journeys J1–J6 are Phase 1. J7–J8 are designed for later phases.

## J1 — First visit to first lesson (student, 18+)

1. **Landing page** → "Start learning free".
2. **Sign up**: name, email, password, date of birth. Rate-limited; the password policy is explained inline.
3. **Onboarding** (one screen, under 2 minutes): class status, target exam, target year, preparation level, daily study hours, preferred language, subjects that feel weakest.
4. **Dashboard** shows one primary next step: *"Start: Position, Path Length and Displacement — it's the first topic in Motion in a Straight Line and has no prerequisites."*
5. **Lesson**: sections with worked examples and knowledge checks. Progress saves as the student scrolls, and returning resumes at the last section.

**Success:** a lesson started within 3 minutes of sign-up. **Edge cases:** duplicate email shows a neutral message without revealing whether the account exists; abandoned onboarding resumes; a slow network shows skeleton states.

## J2 — Under-18 sign-up with guardian consent

1. Sign-up with a date of birth under 18 → the form asks for a guardian's email.
2. The account is created in **consent pending** state. The student sees a holding page explaining what was sent to the guardian and why, with an option to resend.
3. The guardian opens the link → reads in plain language what data is collected and why → **Approve** or **Decline**.
4. On approval, the student continues to onboarding. On decline, the account stays locked and the student is told to talk to their guardian.

**Success:** no learning data is collected from a minor before consent. **Edge cases:** an expired link (7 days) can be reissued by the student; the guardian email cannot equal the student's email; consent can be revoked later (Phase 5 parent account).

## J3 — Daily study loop

1. **Dashboard**: next step with its reason, "continue where you left off", topic mastery with evidence counts, recent test results and this week's study days.
2. Student completes a lesson → takes **practice** on that topic.
3. Each practice answer is checked on the server. A wrong answer reveals the solution and common mistakes; a hint can be requested *before* answering, and hints used are recorded.
4. Mastery updates immediately with an honest interval (for example: "Developing — estimated 68%, likely between 45% and 86%, from 6 questions").
5. The recommendation moves on: next topic whose prerequisites are met, a weak prerequisite to revisit, or the chapter test when every topic is at least *developing*.

**Success:** the student always knows what to do next and why. **Edge cases:** all topic questions already answered (offer review of incorrect ones); no published questions (practice hidden, audit flags it).

## J4 — Stuck on a problem (AI doubt)

1. From anywhere ("Ask a doubt" in the navigation, or "Ask about this" on a practice question) → doubt workspace.
2. Type the problem and optionally attach a photo. Optionally pick the topic. Choose an answer mode (default: *step-by-step*; *hint only* for students who want to keep trying).
3. The answer streams in. A **"Checked"** strip lists calculator verifications. **Related material** links to the relevant lesson and notes.
4. The student follows up in the same thread ("why is acceleration negative here?").
5. If the answer seems wrong, **Report** it with an optional reason.

**Success:** a correct, level-appropriate explanation that teaches the method, with the student able to find the underlying lesson. **Edge cases:** AI not configured (clear state, rest of the app works); daily limit reached (explains the limit and points to lessons, notes and practice, which stay unlimited); unreadable image (tutor asks for a clearer photo or typed values); off-topic request (polite redirect); provider error (retry button, quota not consumed).

## J5 — Chapter test to remediation

1. **Tests** → chapter test card shows questions, duration, sections and marking.
2. **Instructions** page → Start. The server fixes the deadline.
3. **Exam interface**: question palette (not visited / not answered / answered / marked / answered and marked), timer, Save & Next, Mark for review, Clear. Every change autosaves. A refresh or network blip resumes exactly where the student was.
4. **Submit** → confirmation dialog with counts → scored server-side. If the timer runs out, it auto-submits.
5. **Analysis**: score and marks breakdown; accuracy and attempt rate; per-section and per-topic tables; time per question versus the expected time; mistake categories (conceptual/incorrect, careless-fast, slow-correct, unattempted); every question with the student's answer, the correct answer and the solution; **remediation** links for weak topics; **Reattempt**.

**Success:** a student can explain why they lost each mark and knows which topic to fix first. **Edge cases:** two tabs open (the latest save wins; the timer is the same because it is server time); clock skew (the client timer is computed from server time); closing the tab mid-test (the attempt continues to its deadline and auto-finalises).

## J6 — Fixing a content error (educator → reviewer)

1. A student reports confusion, or the curriculum audit flags a problem. An **educator** opens the item in Admin → Content or Questions.
2. **New version** creates a draft copy of the published version. The educator edits it (sections and markdown with live preview; answer key for questions) and writes a change note.
3. **Automated checks** run: schema, LaTeX rendering, answer-key consistency. Failing checks block submission.
4. **Submit for review.** A **reviewer** (who must not be the author) reads the draft, can expand the currently published version to compare, and approves or requests changes with a note.
5. **Publish.** The previous version is archived, the search index is updated, and the audit log records who, what and when. Tests that pinned the earlier question version are unaffected.

**Success:** a fix reaches students within one review cycle, and the old version stays recoverable. **Edge cases:** two drafts of the same item (allowed; publishing one leaves the other as a draft); a reviewer trying to approve their own draft (blocked).

## J7 — Parent check-in (Phase 5, designed)

The guardian links to the student with the student's consent and sees weekly study consistency, course progress, test score trends, strengths and weaknesses at subject level, and upcoming tests. There are no doubt transcripts and no minute-by-minute activity. The tone is supportive: "how you can help this week", not rankings.

## J8 — Proctored mock (Phase 4, designed)

The student consents per test → camera/microphone check → full-screen exam → focus-loss and face-absence events are recorded as *signals*, not verdicts → after the test, a risk score routes only high-risk attempts to a human reviewer → the student can see and appeal any flag. Recordings are deleted after the review window.
