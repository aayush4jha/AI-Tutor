# Design System

**Intent:** a calm, academic workspace. It should feel like a well-made textbook and a good teacher's desk, not a game. The data and the maths are the loudest things on screen; chrome recedes.

Tokens live in [`src/app/globals.css`](../src/app/globals.css). Primitives live in [`src/components/ui/`](../src/components/ui).

## Principles

1. **One primary action per view.** The dashboard leads with a single next step; secondary actions are visibly secondary.
2. **Honest states.** Every list has an empty state, every async action a pending state, every failure a message that says what happened and what to do. Nothing is faked to look busy.
3. **Colour is never the only signal.** Status uses icon + label; subjects use a dot beside a text label; charts carry text values.
4. **Reading first.** Long-form content uses a 65–75 character measure, 1.75 line height, a serif display face for headings and KaTeX for maths.
5. **Quiet motion.** Transitions only on state changes (≤ 200 ms), and all of them respect `prefers-reduced-motion`.

## Tokens

Semantic CSS variables, redefined under `.dark`, exposed to Tailwind via `@theme inline` (`bg-surface`, `text-fg-muted` and so on). Components never use raw hex.

| Role | Light | Dark | Use |
|---|---|---|---|
| `bg` | `#f7f7f4` | `#0e1014` | Page plane |
| `surface` / `surface-2` / `surface-3` | `#fff` / `#f2f2ee` / `#e9e9e3` | `#15181e` / `#1b1f27` / `#242a35` | Cards, wells, tracks |
| `border` / `border-strong` / `border-input` | `#e3e3dc` / `#cfcfc6` / `#8a8e96` | `#262b35` / `#353c4a` / `#646b7a` | Hairlines; form boundaries meet 3:1 |
| `fg` / `fg-muted` / `fg-subtle` | `#15171c` / `#4f535c` / `#64686f` | `#eceef2` / `#b1b6c1` / `#8d93a0` | Text hierarchy (all ≥ 4.5:1 on their surfaces) |
| `primary` | `#1b2236` (ink) | `#e9ecf3` | Primary buttons (inverts in dark) |
| `accent` | `#2a5bd7` | `#7f9cff` | Links, focus ring, progress, selection |
| `success` / `warning` / `danger` | `#1d7a46` / `#9a6200` / `#b42318` | `#4cc38a` / `#e6b450` / `#f27a6e` | Status only, always with icon + label |
| `physics` / `chemistry` / `mathematics` | `#2a78d6` / `#eb6834` / `#1baf7a` | `#3987e5` / `#d95926` / `#199e70` | Subject identity marks |

**Contrast was measured, not eyeballed.** Text tokens meet WCAG AA (≥ 4.5:1) on every surface they sit on. Status text on its soft background is 4.6–5.8:1. Input borders are 3.3:1 against the surface. The subject palette is the first three slots of a validated categorical palette: CVD separation ΔE ≥ 9 for all pairs in both modes. Mathematics light (`#1baf7a`) is under 3:1 against white, so it is only ever used as a dot beside a text label.

## Typography

| Use | Face | Size / weight |
|---|---|---|
| UI and body | Inter (variable) | 14–15 px UI, 16–17 px reading |
| Page and lesson headings | Source Serif 4 | 22–40 px, 600 |
| Timer, codes, keys | JetBrains Mono | `tabular-nums` |
| Maths | KaTeX | inherits size; display equations scroll horizontally on narrow screens |

Large stand-alone numbers (scores, stat tiles) use proportional figures. Tables and timers use tabular figures.

## Layout

- 4 px spacing grid. Cards are 14 px radius, controls 10 px, chips full-pill.
- Student shell: 240 px sidebar ≥ 1024 px, otherwise a 56 px top bar plus a 5-tab bottom bar (safe-area aware).
- Content widths: reading ≈ 768 px, dashboards up to 1152 px, exam full width.
- Every responsive grid declares `grid-cols-1` at the base so long, non-wrapping text truncates instead of overflowing on phones.

## Components (`src/components/ui`)

| Component | Notes |
|---|---|
| `Button`, `ButtonLink`, `buttonClass` | `primary` · `accent` · `secondary` · `ghost` · `danger`; `sm` · `md` · `lg`; disabled and `aria-busy` states |
| `Card` (+ `CardHeader`, `CardTitle`, `CardDescription`, `CardBody`, `CardFooter`) | The only container elevation |
| `Badge`, `SubjectTag`, `ExamTags` | Tones map to status tokens; subject identity = dot + label |
| `Field`, `Input`, `Textarea`, `Select`, `ChoiceChip`, `Label` | Label, hint and error wired with ids; `has-[:checked]` chips for radio and checkbox groups |
| `Meter`, `IntervalBar` | Meter track is a lighter step of the fill hue. IntervalBar shows a mastery estimate with its 80% range. |
| `Callout` | info / success / warning / danger, with icon and `role` |
| `EmptyState`, `Skeleton`, `PageHeader`, `Breadcrumbs`, `Stat` | |
| Client: `ThemeToggle`, `SubmitButton`, `Dialog`, `PrintButton` | `Dialog` is a native `<dialog>` (focus trap, Escape) |

Domain components: `Markdown` / `InlineMarkdown` (GFM + KaTeX, safe links, no raw HTML or remote images), `Plot` (server-rendered SVG graphs with a screen-reader data table), `MasteryBadge`, `ResponseInput` (every question type), `LessonTracker`, `CheckQuestion`, `ExamClient`, `DoubtChat`, plus admin `ContentEditor`, `QuestionEditor` and `WorkflowButton`.

## Data display

- **Stat tiles** for headline numbers (one hero figure per view, e.g. the test score).
- **Meters** for single ratios against a limit (syllabus coverage, lessons completed, section score).
- **Interval bars** for mastery: always with the evidence count in text beside them.
- **Row bars** for time per question: the bar is time spent, the tick is expected time, the value is printed. The rows double as the table view.
- No dual axes, no pie charts, no leaderboards.

## Exam palette states

Not visited (outline) · Not answered (danger tint) · Answered (success fill) · Marked for review (accent tint) · Answered and marked (accent fill + check). Each button has an `aria-label` with its state, and the legend shows counts.

## Voice and tone

Plain, specific, kind. Say what happened and what to do next ("Time is up — your test was submitted automatically"). Never blame the student for our errors. Never promise ranks. Label uncertainty ("likely between 45% and 86%").

## Accessibility checklist (per component)

Visible `:focus-visible` ring · keyboard operable · labels on every control · `aria-current` on navigation · `role="timer"` and `role="meter"` · live regions for practice results and save status · reduced motion · 44 px minimum touch targets on mobile navigation · print styles that drop navigation.
