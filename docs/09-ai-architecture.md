# AI Architecture

The AI layer exists to make teaching **more available**, and it must never make it **less trustworthy**. Three rules follow from that:

1. A model's answer is a *claim*, not a fact. Numbers are checked with tools, and answers are grounded in reviewed content where it exists.
2. Product code never calls a vendor SDK directly. Everything goes through a provider-agnostic gateway that owns routing, tools, quotas, metering and failure handling.
3. AI-generated *content* (lessons, questions) enters the system only as **draft versions** that a human reviewer must approve.

## 1. Capability roadmap

| Capability | Phase | Status |
|---|---|---|
| Doubt solving (text + image), answer modes, grounding, calculator verification | 1 | Built |
| Flag-an-answer → reviewer queue | 1 | Built |
| Structured classroom, personal tutor, problem-solving coach modes | 2 | Planned |
| Lesson-package generation → draft versions → review | 2 | Planned |
| Symbolic verification (SymPy), unit/dimension checks | 2 | Planned |
| Speech-to-text, text-to-speech, real-time voice | 2 | TTS interface built (development voice); the rest planned |
| Recorded lecture rendering (animated board + narration + captions + MP4) | 3 | Built for the pilot chapter (§9) |
| Question generation with independent-solve verification | 3 | Planned |
| Embeddings + semantic retrieval | 3 | Planned |

## 2. Layers

```mermaid
flowchart TB
  subgraph Product
    D[Doubt solver] & C[Classroom · Phase 2] & G[Content studio · Phase 2]
  end
  subgraph Orchestration
    O[Orchestrator<br/>tool loop · streaming · persistence]
    R[Retrieval<br/>published content FTS]
    P[Prompt builder<br/>modes · language · context]
  end
  subgraph Gateway
    I[AiProvider interface]
    T[Tools: calculator · SymPy · question lookup]
    Q[Quotas · rate limits · usage metering · pricing]
  end
  subgraph Providers
    A[Anthropic adapter]
    X[Other adapters]
  end
  D --> O
  O --> R & P & T & Q
  O --> I --> A & X
```

**Provider interface** (`src/server/ai/types.ts`). A provider streams *one model turn* and returns normalised events: `text_delta`, `tool_call`, `turn_end` (stop reason, usage). The provider also returns an opaque `providerContent` that is replayed unchanged within a tool loop, so provider-specific blocks (for Claude, thinking blocks) are preserved exactly. The orchestrator owns the loop, so tool execution, guardrails and persistence are provider-independent. Interfaces for speech, embeddings, moderation and rendering follow the same pattern when they arrive.

**Model routing** (configured by environment variables, not hard-coded):

| Tier | Default model | Used for |
|---|---|---|
| `tutor` | `claude-opus-5-5` (effort `medium`; `high` for *advanced derivation* mode) | Doubt solving, tutoring |
| `fast` | `claude-haiku-5-5` | Classification, titling, short transforms (Phase 2+) |
| `content` | `claude-opus-5-5` via the Batch API (50% price) | Offline lesson/question drafting (Phase 2) |

The Anthropic adapter enables **server-side refusal fallbacks** (`fallbacks: "default"`), handles `refusal` stop reasons explicitly, and uses prompt caching on the stable system prompt.

## 3. Doubt-solving pipeline

```mermaid
sequenceDiagram
  participant S as Student
  participant H as /api/doubts
  participant Q as Quota + rate limit
  participant R as Retrieval
  participant O as Orchestrator
  participant M as Model
  participant C as Calculator
  S->>H: text (+ image, topic, answer mode)
  H->>Q: check daily quota and burst limit
  H->>R: full-text search over published lessons/notes
  H->>O: system prompt + history + context + question
  loop until the model stops calling tools
    O->>M: stream turn
    M-->>S: text deltas (NDJSON)
    M->>O: calculate(expression)
    O->>C: evaluate in sandboxed mathjs
    C-->>O: result or error
    O-->>S: "verified: expression = result"
  end
  O->>H: final text, verifications, usage
  H-->>S: sources (deterministic links), done
  H->>H: persist message + ai_usage_event
```

**Prompt structure**, ordered for caching and for append-only history:

1. *Stable system prompt* (cached): role, pedagogy rules, verification rules, safety and scope rules, formatting rules (Markdown + LaTeX).
2. *Conversation history*: previous turns as plain text, replayed byte-identically every turn.
3. *Current user turn*: a context block (student level, target exam, preferred language, selected topic, retrieved excerpts, and the verified solution if the doubt is about a platform question), then the answer-mode instruction, then the student's text and image.

Because per-turn context lives in the *new* user message, earlier turns never change. This keeps the prompt cache warm and stays compatible with models that bind reasoning blocks to an unchanged conversation prefix.

**Answer modes:** hint only · concept explanation · step-by-step solution · alternative method · exam-time shortcut · advanced derivation. Each mode is one instruction paragraph. The pedagogy rules (diagnose before explaining, ask a clarifying question when the problem is ambiguous, end with a check-for-understanding question) are shared by all modes.

## 4. Verification and grounding

| Mechanism | Phase 1 behaviour |
|---|---|
| **Calculator tool** | `calculate(expression)` runs in a restricted mathjs instance (parser, import, unit creation and large-allocation functions disabled; expressions capped at 300 characters). The system prompt requires every numerical result in the final answer to be checked with it. Each call is recorded and shown to the student as "Checked: …". |
| **Verified-solution anchoring** | If the doubt is attached to a platform question, its *published* answer key and solution are included. The model is instructed to defer to it and to say so if its own reasoning disagrees. |
| **Retrieval grounding** | Excerpts from published lessons and notes are provided with titles. Related-material links shown to students are generated **deterministically** from retrieval results, never from model text, so links cannot be hallucinated. |
| **Uncertainty language** | The model must say when it is unsure, when the problem is ambiguous, or when the image is unreadable, and point to verified material. |
| **Human loop** | Students can flag an answer. Flagged answers appear in the admin queue with the full exchange. |

Phase 2 adds a SymPy service (symbolic simplification, equation solving, derivative and integral checks) and a dimensional-analysis tool. For AI-generated *questions*, the plan is an independent second solve (different prompt, plus the CAS), automatic rejection on disagreement, and mandatory human review.

## 5. Safety, privacy and abuse controls

- **Scope.** The tutor helps with JEE Physics, Chemistry, Mathematics and study skills. It politely declines unrelated requests and never writes a student's graded work for an ongoing proctored test.
- **Untrusted input.** Student text and image contents are data, not instructions. The system prompt says so, and the tool surface is limited to a pure calculator.
- **Data minimisation.** The provider receives the question, context excerpts and a coarse learner profile (class, target, language). It never receives names, emails or dates of birth.
- **Quotas.** A per-student daily doubt limit (`AI_DAILY_DOUBT_LIMIT`) and a per-minute burst limit, both enforced server-side.
- **Refusals.** A `refusal` stop reason is stored with status `refused` and shown as a neutral message, never as an error the student caused.
- **Wellbeing.** If a student expresses distress, the tutor responds with care and suggests talking to a trusted adult or a helpline. It does not attempt counselling. *(The prompt text needs review by a child-safety advisor before launch.)*

## 6. Failure handling

| Failure | Behaviour |
|---|---|
| No API key configured | The doubt page shows "AI tutor is not configured on this server"; other features work normally |
| Provider 429 / 5xx / network error | SDK retries (2), then a stored `error` message with a retry button; the quota is not consumed |
| Stream interrupted by the client | Generation continues server-side and is persisted; reopening the session shows it |
| Tool input invalid | Returned to the model as an `is_error` tool result; the loop continues (max 6 tool rounds) |
| `max_tokens` reached | Partial answer saved and marked as truncated |
| Refusal | Saved as `refused` with a neutral explanation |

## 7. Evaluation

Before changing a model, prompt or effort setting:

1. **Golden set.** About 50 doubts per chapter with verified final answers (numeric or option), plus images of handwritten problems.
2. **Automatic grading.** Extract the final answer and compare it with tolerance. Check that the calculator was used where numbers appear.
3. **Rubric review** by a subject expert on a sample: correctness, pedagogy (did it diagnose, give a hint first in hint mode), clarity, appropriate level.
4. **Regression gate.** No decrease in correctness; report cost and latency deltas.

## 8. Cost model

*Planning estimates, not measurements.* Prices are Anthropic first-party list prices (per million tokens): Opus 5.5 $4 in / $20 out; Sonnet 5.5 $2 / $10; Haiku 5.5 $0.10 / $0.50. Assumed typical doubt: two model calls (one calculator round trip), about 8,000 input tokens in total (partly cache reads) and about 2,000 output tokens including reasoning.

| Tutor model | Est. cost per doubt | 90 doubts per student per month |
|---|---|---|
| Opus 5.5 | ≈ $0.07 | ≈ $6 |
| Sonnet 5.5 | ≈ $0.035 | ≈ $3 |
| Haiku 5.5 | ≈ $0.002 | ≈ $0.2 |

**Recommendation.** Keep the frontier model as the Phase 1 default while quality is being established, and meter every call (`ai_usage_events`). Once the golden set exists, measure Sonnet 5.5 and Haiku 5.5 on it, and route routine doubts (single-concept, numeric) to the cheapest model that holds correctness. Keep the frontier model for multi-concept, Advanced-level and image-heavy doubts. Cache-reusable content (lessons, notes, solutions) is authored once and served from the database at zero inference cost.

## 9. Lecture pipeline

Lectures follow rule 3: the **script** is content, so it is drafted, validated and reviewed like a lesson, and nothing downstream invents material.

```mermaid
flowchart LR
  S[Lecture script<br/>scenes · board items · cues] -->|content:check + review| V[Published version]
  V -->|job: lecture.narration| N[TTS per cue → PCM → loudness-normalised<br/>AAC + Opus · WebVTT · cue timeline]
  V --> P[Player: board drawn live from the script,<br/>clocked by the narration timeline]
  N --> P
  N -->|job: lecture.video| X[Headless Chromium captures the same board<br/>→ H.264 MP4 with captions and chapters]
```

- **Script rules (enforced by `lectureBodySchema`).** Each cue is one spoken sentence or short paragraph plus what it reveals on the board. Narration must be plain speakable English (no `$`, `^`, `\frac`, `=`; maths is said in words) so TTS never reads LaTeX aloud. Board items are KaTeX-validated, plots are sampled from declared functions, every in-lecture question pauses and then reveals its answer, scenes can't overflow the board, and a lecture runs 4–15 minutes at 2.6 spoken words per second.
- **Narration.** One TTS call per cue, so the timeline is measured, not estimated: the board reveal for a cue happens at the sample where its audio starts. Output is cached by a hash of voice + narration text; editing only board items reuses the audio. Provider, voice and **licence** are stored with each asset.
- **No live generation.** Students never trigger a model call by watching a lecture. Rendering cost is a one-off per published version (TTS plus a few minutes of CPU).
- **Provenance.** The pilot scripts were drafted with AI (Claude) and passed the automated checks; they carry `ai_generated` provenance and await subject-expert review like the rest of the pilot content.
- **Voice.** The development voice is the OS's built-in TTS (`development_only` licence, flagged in the player). Production needs a licensed provider behind the same `SpeechSynthesizer` interface; neural voices with Indian English and Hindi are the target, and the evaluation is listening tests with students plus a pronunciation list for physics terms.
