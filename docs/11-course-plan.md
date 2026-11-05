# Course Plan: a long-term JEE course

GURUKUL is designed as a one- or two-year course, not a crash course. Every student gets a dated plan from their first class to JEE Advanced. It covers which chapter is taught on which day, the tests that follow, and how the rest of each day is spent: school, practice, revision, sport, a hobby and sleep. The plan is generated from the official syllabus (93 chapters, 665 topics) and the student's settings, so it always reflects the current curriculum.

Code: [`src/lib/planning/`](../src/lib/planning) (pure, deterministic engine with tests), [`src/server/planning/`](../src/server/planning) (settings, progress, re-planning, test assembly), student pages under `/planner`.

## Programmes

| Programme | Who | Teaching | Then |
|---|---|---|---|
| **Two-year** | Starting Class 11 | Apr (Class 11) → Class 11 annual exams: Class 11 chapters in school order. Mar: Class 11 consolidation and a full Class 11 test. Apr (Class 12) → Nov: Class 12 chapters, with the first class of every week a Class 11 revision class | Dec–Jan: revision and mocks · JEE Main session 1 · board exams · session 2 · Advanced phase |
| **One-year** | Starting Class 12 | Apr → Nov: Class 12 at full depth in school order, with a faster recap of Class 11 (about 0.4 classes per topic) | as above |
| **Dropper** (after Class 12) | No school or boards | Jun → mid-Dec: the full syllabus, three classes a class day by default | Dec–Jan revision · session 1 · a second revision cycle · session 2 · Advanced |

A student's class status picks the programme; they can change it in plan settings. JEE Main-only students skip chapters and topics that are only in the JEE Advanced syllabus, and their plan ends after session 2.

## The week

- **3 or 4 class days** (default Monday, Wednesday, Friday, Saturday), never more. Each class day has **two 90-minute classes** after school (16:30 by default), or three for students not in school.
- **Class evenings:** a 45-minute review of the day's classes, then a 20-minute **topic test** for each topic finished that day.
- **Other weekdays:** school homework, **at least an hour of sport**, 90 minutes of **practice** on the week's topics, and 45 minutes of **spaced revision**. Spaced revision covers what was taught 1, 7 and 30 days earlier.
- **Saturday** (if not a class day): a hobby or club hour on top of the above.
- **Sunday:** test morning, if one is due, with an hour to analyse mistakes. Otherwise weekly revision. Two hours of **co-curricular** time (music, art, a club, coding, volunteering), sport, and 30 minutes to plan the week.
- **Sleep:** lights out by 22:30, every day.

## Tests

| Test | When | What |
|---|---|---|
| Topic test | Evening of the class that finishes the topic | About 8 questions, 15–20 minutes. May use practice questions the student hasn't seen |
| Chapter test | First free non-class day after a chapter's last class | 25 questions, 1 hour. If several chapters of a subject finish close together, they are tested together (up to three) |
| Monthly test | Last free Sunday of each teaching month | JEE Main pattern on everything taught so far: 3 hours once six or more chapters are done, 90 minutes before that |
| Class 11 full test | End of the Class 11 consolidation (two-year course) | JEE Main pattern, all Class 11 chapters |
| Full mocks (Main) | Every free Sunday in revision months, plus a midweek mock in the last six weeks before a session | 75 questions, 3 hours, +4/−1 |
| Advanced mocks | Sundays (and midweek near the exam) in the Advanced phase | Paper 1 and Paper 2 on the same day |

When a student opens a plan test, the platform builds a **private** test for them from reviewed questions in the bank (or uses the shared chapter test where one exists). It never pads a test with unreviewed questions. If the bank does not yet have enough questions, the test says so and points to practice instead.

## Exam seasons and holidays

JEE classes **pause** during school half-yearly and annual exams, pre-boards, board exams, the Diwali break and the winter break. During school exams the day becomes exam preparation, with a 30-minute JEE formula revision to keep JEE material warm. In the ten days before school exams, practice blocks turn into school-exam preparation. Between JEE Main session 1 and the boards there is one JEE class a week; during the boards, none. Summer vacation keeps classes running: no school, so the day frees up for practice and sport.

**Dates are estimates.** Exam and holiday dates follow the usual pattern: CBSE-style schools, NTA's JEE Main sessions in late January and early April, and JEE Advanced on a Sunday in the second half of May. Diwali comes from a lookup table. Each estimate is labelled as one, and students set their school's real dates in plan settings. Agencies announce official dates each year; update the estimates in [`calendar.ts`](../src/lib/planning/calendar.ts) when they do.

## Pace: fitting the syllabus, never cramming

Classes are fixed by the calendar, and the syllabus is fitted to them. The engine does not add classes to cover more.

- A **comfortable pace** is three classes for every four topics (topics vary a lot in size) plus one problem-solving class per chapter. The default two-year plan (4 days a week from April) runs at about 85% of that.
- Chapters get classes in proportion to their size. All three subjects advance together, and no subject is taught twice on the same day when another is available.
- Below 65% of the comfortable pace, the plan is flagged **compressed**. It says so plainly and suggests adding a class day, starting earlier or aiming a year later. Typical cases are late joiners and one-year courses on three days a week. Spare capacity becomes revision-and-doubt classes.
- **Falling behind:** the plan counts classes not ticked in the last three weeks. **Re-plan from next week** restarts the plan next Monday without the topics already covered (ticked classes and finished lessons), so the remaining syllabus is spread over the time left rather than crammed.

A class counts as done when the student ticks it, or automatically once every topic it covered has been studied (lesson finished or lecture watched). A test counts as done once its plan test is submitted.

## Teaching order

[`sequence.ts`](../src/lib/planning/sequence.ts) lists all 93 chapters per subject and class in NCERT textbook order, so coaching and school support each other. JEE-only chapters sit next to the chapters they build on. For example, *States of Matter* follows *Chemical Bonding*, and *Solid State* opens Class 12 Chemistry. A test checks that every syllabus chapter appears exactly once.

## Not yet

- **Lessons and questions exist for one pilot chapter.** The plan covers every chapter, and its classes and tests open as content is published. Until then, plan classes show *Lesson coming soon* and plan tests explain that their questions are still being written.
- **No live batches or timetabled teachers.** Each student has their own plan. Batches (a shared plan and common monthly tests with ranks) are a natural next step.
- **No reminders yet.** There are no notifications and no parent view.
- **Estimated windows only for CBSE-style schools.** State boards with different calendars must enter their own dates.
