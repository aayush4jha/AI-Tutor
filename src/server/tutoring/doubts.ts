import { and, asc, desc, eq, gte, inArray, sql } from "drizzle-orm";
import { z } from "zod";
import { getAiProvider } from "@/server/ai";
import { type OrchestratorEvent, runToolLoop } from "@/server/ai/orchestrator";
import { estimateCostUsd } from "@/server/ai/pricing";
import { AiProviderError, type ProviderMessage, type UserPart } from "@/server/ai/types";
import { formatAnswer, loadQuestionVersions } from "@/server/assessment/questions";
import type { SessionUser } from "@/server/auth/sessions";
import { searchPublishedContent } from "@/server/content/search";
import { getDb } from "@/server/db";
import {
  aiUsageEvents,
  chapters,
  type MessageAttachment,
  questions,
  type SourceLink,
  subjects,
  testAttempts,
  testQuestions,
  topics,
  tutoringMessages,
  tutoringSessions,
  type VerificationRecord,
} from "@/server/db/schema";
import { recordEvent } from "@/server/learning/events";
import { env } from "@/server/platform/env";
import { AppError, invalid, notFound } from "@/server/platform/errors";
import { logger } from "@/server/platform/logger";
import { rateLimiter } from "@/server/platform/rate-limit";
import { ANSWER_MODE_KEYS, type AnswerMode, composeTurnText, TUTOR_SYSTEM_PROMPT } from "./prompts";
import { readUpload, saveDoubtImage } from "./uploads";

const HISTORY_TURNS = 10;
const DAY_MS = 24 * 60 * 60 * 1000;

export const doubtInputSchema = z.object({
  text: z.string().trim().max(4000, "Keep your question under 4,000 characters.").default(""),
  answerMode: z.enum(ANSWER_MODE_KEYS as [AnswerMode, ...AnswerMode[]]).default("step_by_step"),
  topicId: z.uuid().nullish(),
  questionId: z.uuid().nullish(),
});
export type DoubtInput = z.input<typeof doubtInputSchema>;

export type DoubtStreamEvent =
  | { type: "session"; sessionId: string; userMessageId: string }
  | { type: "sources"; sources: SourceLink[] }
  | { type: "text"; text: string }
  | { type: "verification"; record: VerificationRecord }
  | { type: "done"; messageId: string; status: "complete" | "refused" | "error"; truncated: boolean; remaining: number }
  | { type: "error"; message: string; retryable: boolean };

export function isAiConfigured() {
  return getAiProvider().isConfigured();
}

/** Answers that consumed quota in the last 24 hours (failed generations don't count). */
export async function getDoubtAllowance(userId: string) {
  const limit = env().AI_DAILY_DOUBT_LIMIT;
  const since = new Date(Date.now() - DAY_MS);
  const rows = await getDb()
    .select({ createdAt: tutoringMessages.createdAt })
    .from(tutoringMessages)
    .innerJoin(tutoringSessions, eq(tutoringSessions.id, tutoringMessages.sessionId))
    .where(
      and(
        eq(tutoringSessions.userId, userId),
        eq(tutoringMessages.role, "assistant"),
        inArray(tutoringMessages.status, ["complete", "refused"]),
        gte(tutoringMessages.createdAt, since),
      ),
    )
    .orderBy(asc(tutoringMessages.createdAt));
  const used = rows.length;
  const oldest = rows[0]?.createdAt;
  return { limit, used, remaining: Math.max(0, limit - used), resetsAt: oldest ? new Date(oldest.getTime() + DAY_MS) : null };
}

async function ownedSession(userId: string, sessionId: string) {
  const [session] = await getDb()
    .select()
    .from(tutoringSessions)
    .where(and(eq(tutoringSessions.id, sessionId), eq(tutoringSessions.userId, userId)))
    .limit(1);
  if (!session) throw notFound("Conversation");
  return session;
}

export async function listDoubtSessions(userId: string) {
  return getDb()
    .select({ id: tutoringSessions.id, title: tutoringSessions.title, updatedAt: tutoringSessions.updatedAt, topicName: topics.name })
    .from(tutoringSessions)
    .leftJoin(topics, eq(topics.id, tutoringSessions.topicId))
    .where(eq(tutoringSessions.userId, userId))
    .orderBy(desc(tutoringSessions.updatedAt))
    .limit(50);
}

export async function getDoubtSession(userId: string, sessionId: string) {
  const session = await ownedSession(userId, sessionId);
  const messages = await getDb()
    .select({
      id: tutoringMessages.id,
      role: tutoringMessages.role,
      content: tutoringMessages.content,
      answerMode: tutoringMessages.answerMode,
      attachments: tutoringMessages.attachments,
      status: tutoringMessages.status,
      model: tutoringMessages.model,
      verification: tutoringMessages.verification,
      sources: tutoringMessages.sources,
      errorCode: tutoringMessages.errorCode,
      flaggedAt: tutoringMessages.flaggedAt,
      createdAt: tutoringMessages.createdAt,
    })
    .from(tutoringMessages)
    .where(eq(tutoringMessages.sessionId, sessionId))
    .orderBy(asc(tutoringMessages.createdAt));
  const [topic] = session.topicId
    ? await getDb().select({ id: topics.id, name: topics.name }).from(topics).where(eq(topics.id, session.topicId))
    : [];
  return { session, messages, topic: topic ?? null };
}

/** A question may be discussed if it's a practice question, or a test question from a test the student has finished. */
async function loadDiscussableQuestion(userId: string, questionId: string) {
  const db = getDb();
  const [q] = await db.select().from(questions).where(eq(questions.id, questionId)).limit(1);
  if (!q?.publishedVersionId) return null;
  if (q.usage === "assessment") {
    const finished = await db
      .select({ id: testAttempts.id })
      .from(testAttempts)
      .innerJoin(testQuestions, eq(testQuestions.testId, testAttempts.testId))
      .where(and(eq(testAttempts.userId, userId), eq(testQuestions.questionId, questionId), sql`${testAttempts.status} <> 'in_progress'`))
      .limit(1);
    if (finished.length === 0) throw invalid("You can ask about test questions after you've submitted the test.");
  }
  const loaded = (await loadQuestionVersions(db, [q.publishedVersionId])).get(q.publishedVersionId)!;
  return { question: q, loaded };
}

async function buildHistory(userId: string, sessionId: string): Promise<ProviderMessage[]> {
  const rows = await getDb()
    .select()
    .from(tutoringMessages)
    .where(eq(tutoringMessages.sessionId, sessionId))
    .orderBy(asc(tutoringMessages.createdAt));
  // Keep only exchanges whose answer completed; failed or refused turns are not replayed.
  const pairs: { user: (typeof rows)[number]; assistant: (typeof rows)[number] }[] = [];
  for (let i = 0; i < rows.length - 1; i++) {
    const user = rows[i]!;
    const assistant = rows[i + 1]!;
    if (user.role === "user" && assistant.role === "assistant" && assistant.status === "complete") pairs.push({ user, assistant });
  }
  const history: ProviderMessage[] = [];
  for (const { user, assistant } of pairs.slice(-HISTORY_TURNS)) {
    const parts: UserPart[] = [];
    for (const a of user.attachments) {
      try {
        const file = await readUpload(userId, a.uploadId);
        parts.push({ type: "image", mediaType: file.mimeType, base64: file.bytes.toString("base64") });
      } catch {
        parts.push({ type: "text", text: "(An image was attached here but is no longer available.)" });
      }
    }
    parts.push({ type: "text", text: user.modelInput ?? user.content });
    history.push({ role: "user", parts }, { role: "assistant", text: assistant.content });
  }
  return history;
}

/**
 * Validates and records the student's turn, then streams the tutor's answer through `emit`.
 * Generation continues and is persisted even if the browser disconnects.
 */
export async function askDoubt(
  user: SessionUser & { profile: NonNullable<SessionUser["profile"]> },
  args: { sessionId: string | null; input: DoubtInput; image: Buffer | null },
  emit: (event: DoubtStreamEvent) => void,
) {
  const provider = getAiProvider();
  if (!provider.isConfigured()) throw new AppError("UNAVAILABLE", "The AI tutor is not configured on this server yet.");
  const input = doubtInputSchema.parse(args.input);
  if (!input.text && !args.image) throw invalid("Type your question or attach a photo of it.");

  rateLimiter.consume(`doubt:${user.id}`, 6, 60_000);
  const allowance = await getDoubtAllowance(user.id);
  if (allowance.remaining <= 0) {
    throw new AppError("RATE_LIMITED", "You've reached today's limit for AI doubts.", { resetsAt: allowance.resetsAt?.toISOString() });
  }

  const db = getDb();
  const existing = args.sessionId ? await ownedSession(user.id, args.sessionId) : null;
  const topicId = input.topicId ?? existing?.topicId ?? null;
  const questionId = input.questionId ?? existing?.questionId ?? null;

  const [topic] = topicId
    ? await db
        .select({ id: topics.id, name: topics.name, chapterName: chapters.name, subjectName: subjects.name })
        .from(topics)
        .innerJoin(chapters, eq(chapters.id, topics.chapterId))
        .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
        .where(eq(topics.id, topicId))
    : [];
  if (topicId && !topic) throw invalid("Unknown topic.");
  const discussable = questionId ? await loadDiscussableQuestion(user.id, questionId) : null;

  const image = args.image ? await saveDoubtImage(user.id, args.image) : null;
  const queryText = [input.text, discussable?.loaded.version.stem ?? "", topic?.name ?? ""].join(" ");
  const hits = await searchPublishedContent(queryText, { topicId, limit: 4 });
  const sources: SourceLink[] = hits.map((h) => ({ title: h.title, href: h.href, kind: h.kind }));

  const modelInput = composeTurnText(
    {
      learner: {
        classStatus: user.profile.classStatus,
        targetExam: user.profile.targetExam,
        targetYear: user.profile.targetYear,
        prepLevel: user.profile.prepLevel,
        language: user.profile.preferredLanguage,
      },
      answerMode: input.answerMode,
      topic: topic ?? null,
      excerpts: hits.map((h) => ({ title: h.title, kind: h.kind, excerpt: h.excerpt })),
      verifiedQuestion: discussable
        ? {
            stem: discussable.loaded.version.stem,
            options: discussable.loaded.options.map((o) => ({ label: o.label, body: o.body })),
            correctAnswer: formatAnswer(discussable.loaded),
            solution: discussable.loaded.solutions.find((s) => s.kind === "primary")?.body ?? "",
          }
        : null,
      hasImage: !!image,
    },
    input.text,
  );

  const history = existing ? await buildHistory(user.id, existing.id) : [];
  const { session, userMessage } = await db.transaction(async (tx) => {
    const [session] = existing
      ? [existing]
      : await tx
          .insert(tutoringSessions)
          .values({
            userId: user.id,
            title: (input.text || (discussable ? "Question from practice" : "Photo of a problem")).replace(/\s+/g, " ").slice(0, 80),
            topicId,
            questionId,
          })
          .returning();
    const attachments: MessageAttachment[] = image ? [{ uploadId: image.uploadId, mimeType: image.mimeType }] : [];
    const [userMessage] = await tx
      .insert(tutoringMessages)
      .values({ sessionId: session!.id, role: "user", content: input.text, modelInput, answerMode: input.answerMode, attachments, sources })
      .returning({ id: tutoringMessages.id });
    await tx.update(tutoringSessions).set({ updatedAt: new Date() }).where(eq(tutoringSessions.id, session!.id));
    await recordEvent(tx, { userId: user.id, type: "doubt_asked", topicId, entityId: session!.id, payload: { answerMode: input.answerMode, image: !!image } });
    return { session: session!, userMessage: userMessage! };
  });

  emit({ type: "session", sessionId: session.id, userMessageId: userMessage.id });
  emit({ type: "sources", sources });

  const parts: UserPart[] = [];
  if (image && args.image) parts.push({ type: "image", mediaType: image.mimeType, base64: args.image.toString("base64") });
  parts.push({ type: "text", text: modelInput });

  const started = Date.now();
  let streamed = "";
  const verifications: VerificationRecord[] = [];
  try {
    const result = await runToolLoop({
      provider,
      tier: "tutor",
      system: TUTOR_SYSTEM_PROMPT,
      messages: [...history, { role: "user", parts }],
      effort: input.answerMode === "advanced" ? "high" : "medium",
      onEvent: (event: OrchestratorEvent) => {
        if (event.type === "text") {
          streamed += event.text;
          emit({ type: "text", text: event.text });
        } else {
          verifications.push(event.record);
          emit({ type: "verification", record: event.record });
        }
      },
    });
    const refused = result.stopReason === "refusal";
    const truncated = result.stopReason === "max_tokens" || result.stopReason === "tool_limit";
    const content = refused
      ? "I can't help with that request. If this was a genuine JEE question, try rephrasing it, or ask about the concept involved."
      : result.text;
    const [assistant] = await db.transaction(async (tx) => {
      const inserted = await tx
        .insert(tutoringMessages)
        .values({
          sessionId: session.id,
          role: "assistant",
          content,
          status: refused ? "refused" : "complete",
          provider: provider.id,
          model: result.model,
          verification: verifications,
          sources,
          errorCode: truncated ? result.stopReason : null,
        })
        .returning({ id: tutoringMessages.id });
      await tx.insert(aiUsageEvents).values({
        userId: user.id,
        feature: "doubt",
        provider: provider.id,
        model: result.model,
        inputTokens: result.usage.inputTokens,
        outputTokens: result.usage.outputTokens,
        cacheReadTokens: result.usage.cacheReadTokens,
        estimatedCostUsd: estimateCostUsd(result.model, result.usage).toFixed(6),
        latencyMs: Date.now() - started,
        outcome: refused ? "refused" : truncated ? "truncated" : "ok",
      });
      await tx.update(tutoringSessions).set({ updatedAt: new Date() }).where(eq(tutoringSessions.id, session.id));
      return inserted;
    });
    emit({ type: "done", messageId: assistant!.id, status: refused ? "refused" : "complete", truncated, remaining: allowance.remaining - 1 });
  } catch (error) {
    const providerError = error instanceof AiProviderError ? error : null;
    logger.error("doubt.generation_failed", { sessionId: session.id, kind: providerError?.kind, error });
    const message = providerError?.message ?? "Something went wrong while generating the answer.";
    const [failed] = await db
      .insert(tutoringMessages)
      .values({
        sessionId: session.id,
        role: "assistant",
        content: streamed,
        status: "error",
        provider: provider.id,
        verification: verifications,
        sources,
        errorCode: providerError?.kind ?? "unknown",
      })
      .returning({ id: tutoringMessages.id });
    await db.insert(aiUsageEvents).values({
      userId: user.id,
      feature: "doubt",
      provider: provider.id,
      model: provider.modelFor("tutor"),
      latencyMs: Date.now() - started,
      outcome: `error:${providerError?.kind ?? "unknown"}`,
    });
    emit({ type: "error", message, retryable: providerError?.retryable ?? false });
    emit({ type: "done", messageId: failed!.id, status: "error", truncated: false, remaining: allowance.remaining });
  }
}

export async function flagAssistantMessage(userId: string, messageId: string, reason: string) {
  const db = getDb();
  const [row] = await db
    .select({ id: tutoringMessages.id, role: tutoringMessages.role })
    .from(tutoringMessages)
    .innerJoin(tutoringSessions, eq(tutoringSessions.id, tutoringMessages.sessionId))
    .where(and(eq(tutoringMessages.id, messageId), eq(tutoringSessions.userId, userId)))
    .limit(1);
  if (!row || row.role !== "assistant") throw notFound("Answer");
  await db
    .update(tutoringMessages)
    .set({ flaggedAt: new Date(), flagReason: reason.trim().slice(0, 500) || "Reported by student" })
    .where(eq(tutoringMessages.id, messageId));
}

export async function deleteDoubtSession(userId: string, sessionId: string) {
  await ownedSession(userId, sessionId);
  await getDb().delete(tutoringSessions).where(eq(tutoringSessions.id, sessionId));
}

