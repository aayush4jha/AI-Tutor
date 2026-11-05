import { eq } from "drizzle-orm";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { setAiProviderForTesting } from "@/server/ai";
import { type AiProvider, AiProviderError, type TurnRequest, type TurnResult } from "@/server/ai/types";
import { startAttempt } from "@/server/assessment/tests";
import { getDb } from "@/server/db";
import { aiUsageEvents, questions, tests, topics, tutoringMessages, uploads } from "@/server/db/schema";
import { overrideEnvForTesting } from "@/server/platform/env";
import { askDoubt, type DoubtStreamEvent, getDoubtAllowance, getDoubtSession } from "@/server/tutoring/doubts";
import { useMemoryStorage } from "../support/memory-storage";
import { createStudent, createTestDatabase } from "../support/test-db";

type ScriptedTurn = { text?: string; toolCalls?: { name: string; input: unknown }[]; error?: AiProviderError; stopReason?: TurnResult["stopReason"] };

/** A provider that plays back scripted turns and records every request it receives. */
class ScriptedProvider implements AiProvider {
  readonly id = "scripted";
  requests: TurnRequest[] = [];
  constructor(private script: ScriptedTurn[]) {}
  isConfigured() {
    return true;
  }
  modelFor() {
    return "scripted-model";
  }
  async streamTurn(request: TurnRequest, onEvent: (e: { type: "text_delta"; text: string }) => void): Promise<TurnResult> {
    this.requests.push(structuredClone(request));
    const turn = this.script.shift();
    if (!turn) throw new Error("script exhausted");
    if (turn.error) throw turn.error;
    for (const word of (turn.text ?? "").split(/(?<= )/)) if (word) onEvent({ type: "text_delta", text: word });
    const toolCalls = (turn.toolCalls ?? []).map((c, i) => ({ id: `call_${this.requests.length}_${i}`, ...c }));
    return {
      stopReason: turn.stopReason ?? (toolCalls.length ? "tool_use" : "end_turn"),
      text: turn.text ?? "",
      toolCalls,
      usage: { inputTokens: 1000, outputTokens: 200, cacheReadTokens: 0, cacheWriteTokens: 0 },
      model: "scripted-model",
      replay: [{ type: "opaque-provider-block", n: this.requests.length }],
    };
  }
}

const PNG = Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(64, 1)]);

beforeAll(async () => {
  await createTestDatabase();
  useMemoryStorage();
});
afterEach(() => setAiProviderForTesting(undefined));

async function ask(student: Awaited<ReturnType<typeof createStudent>>, args: Parameters<typeof askDoubt>[1]) {
  const events: DoubtStreamEvent[] = [];
  await askDoubt(student, args, (e) => events.push(e));
  return events;
}

describe("AI doubt solving", () => {
  it("streams, verifies arithmetic with the calculator tool, grounds in content and records usage", async () => {
    const provider = new ScriptedProvider([
      { text: "Let me check the height. ", toolCalls: [{ name: "calculate", input: { expression: "20^2 / (2 * 10)" } }] },
      { text: "The maximum height is $20\\ \\text{m}$." },
    ]);
    setAiProviderForTesting(provider);
    const student = await createStudent();
    const [topic] = await getDb().select().from(topics).where(eq(topics.slug, "free-fall"));
    const events = await ask(student, {
      sessionId: null,
      input: { text: "A ball is thrown vertically upward at 20 m/s. How high does it rise? Take g = 10.", topicId: topic!.id, answerMode: "step_by_step" },
      image: null,
    });

    expect(events.map((e) => e.type)).toEqual(expect.arrayContaining(["session", "sources", "text", "verification", "done"]));
    expect(events.find((e) => e.type === "verification")).toMatchObject({ record: { expression: "20^2 / (2 * 10)", result: "20" } });
    const sources = events.find((e) => e.type === "sources") as Extract<DoubtStreamEvent, { type: "sources" }>;
    expect(sources.sources[0]?.href).toContain("/free-fall");

    // The second model turn received the replayed provider content and the tool result.
    const second = provider.requests[1]!;
    expect(second.messages.at(-2)).toMatchObject({ role: "assistant_replay" });
    expect(second.messages.at(-1)).toMatchObject({ role: "tool_results", results: [{ content: "20", isError: false }] });
    // Context (excerpts, mode) travels in the user turn; the system prompt is the frozen one.
    const userText = (provider.requests[0]!.messages.at(-1) as { parts: { type: string; text?: string }[] }).parts.at(-1)!.text!;
    expect(userText).toContain("Answer mode: Step-by-step solution");
    expect(userText).toContain("Course excerpts");
    expect(provider.requests[0]!.system).toBe(provider.requests[1]!.system);

    const sessionId = (events[0] as Extract<DoubtStreamEvent, { type: "session" }>).sessionId;
    const { messages } = await getDoubtSession(student.id, sessionId);
    const answer = messages.find((m) => m.role === "assistant")!;
    expect(answer.status).toBe("complete");
    expect(answer.content).toBe("Let me check the height. \n\nThe maximum height is $20\\ \\text{m}$.");
    expect(answer.verification).toHaveLength(1);
    const usage = await getDb().select().from(aiUsageEvents).where(eq(aiUsageEvents.userId, student.id));
    expect(usage[0]).toMatchObject({ inputTokens: 2000, outputTokens: 400, outcome: "ok" });
    expect((await getDoubtAllowance(student.id)).used).toBe(1);

    // Follow-up: the earlier turn is replayed byte-for-byte.
    const followUp = new ScriptedProvider([{ text: "Because the velocity at the top is zero." }]);
    setAiProviderForTesting(followUp);
    await ask(student, { sessionId, input: { text: "Why is v = 0 at the top?", answerMode: "concept" }, image: null });
    const [userMsg] = await getDb().select().from(tutoringMessages).where(eq(tutoringMessages.sessionId, sessionId)).limit(1);
    const replayed = followUp.requests[0]!.messages[0] as { role: string; parts: { text?: string }[] };
    expect(replayed.role).toBe("user");
    expect(replayed.parts.at(-1)!.text).toBe(userMsg!.modelInput);
    expect(followUp.requests[0]!.messages[1]).toEqual({ role: "assistant", text: answer.content });
  });

  it("stores a failed generation without consuming quota", async () => {
    setAiProviderForTesting(new ScriptedProvider([{ error: new AiProviderError("busy", "overloaded", true) }]));
    const student = await createStudent();
    const events = await ask(student, { sessionId: null, input: { text: "What is displacement?" }, image: null });
    expect(events.find((e) => e.type === "error")).toMatchObject({ retryable: true });
    expect(events.find((e) => e.type === "done")).toMatchObject({ status: "error" });
    expect((await getDoubtAllowance(student.id)).used).toBe(0);
  });

  it("enforces the daily limit", async () => {
    overrideEnvForTesting({ AI_DAILY_DOUBT_LIMIT: 2 });
    const student = await createStudent();
    setAiProviderForTesting(new ScriptedProvider([{ text: "One." }, { text: "Two." }]));
    await ask(student, { sessionId: null, input: { text: "Q1 about velocity" }, image: null });
    await ask(student, { sessionId: null, input: { text: "Q2 about velocity" }, image: null });
    await expect(ask(student, { sessionId: null, input: { text: "Q3" }, image: null })).rejects.toThrow(/today's limit/);
    overrideEnvForTesting({ AI_DAILY_DOUBT_LIMIT: 25 });
  });

  it("accepts real images only, and sends them to the model", async () => {
    const provider = new ScriptedProvider([{ text: "I can see the diagram." }]);
    setAiProviderForTesting(provider);
    const student = await createStudent();
    await ask(student, { sessionId: null, input: { text: "" }, image: PNG });
    const parts = (provider.requests[0]!.messages.at(-1) as { parts: { type: string; mediaType?: string }[] }).parts;
    expect(parts[0]).toMatchObject({ type: "image", mediaType: "image/png" });
    expect(await getDb().select().from(uploads).where(eq(uploads.userId, student.id))).toHaveLength(1);
    await expect(ask(student, { sessionId: null, input: { text: "" }, image: Buffer.from("<svg onload=alert(1)>") })).rejects.toThrow(/PNG, JPEG/);
  });

  it("keeps conversations private and test questions sealed until submission", async () => {
    setAiProviderForTesting(new ScriptedProvider([{ text: "Answer." }]));
    const owner = await createStudent();
    const other = await createStudent();
    const events = await ask(owner, { sessionId: null, input: { text: "Explain relative velocity" }, image: null });
    const sessionId = (events[0] as Extract<DoubtStreamEvent, { type: "session" }>).sessionId;
    await expect(getDoubtSession(other.id, sessionId)).rejects.toThrow(/not found/);
    await expect(ask(other, { sessionId, input: { text: "hijack" }, image: null })).rejects.toThrow(/not found/);

    const [test] = await getDb().select().from(tests).limit(1);
    await startAttempt(owner.id, test!.id);
    const [testQuestion] = await getDb().select().from(questions).where(eq(questions.usage, "assessment")).limit(1);
    await expect(ask(owner, { sessionId: null, input: { text: "help", questionId: testQuestion!.id }, image: null })).rejects.toThrow(
      /after you've submitted/,
    );
  });

  it("reports when AI is not configured instead of faking an answer", async () => {
    setAiProviderForTesting({ ...new ScriptedProvider([]), id: "none", isConfigured: () => false, modelFor: () => "none", streamTurn: async () => { throw new Error("unreachable"); } });
    const student = await createStudent();
    await expect(ask(student, { sessionId: null, input: { text: "hello" }, image: null })).rejects.toThrow(/not configured/);
  });
});
