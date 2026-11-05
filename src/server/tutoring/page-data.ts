import { eq } from "drizzle-orm";
import { listAvailableTopics } from "@/server/curriculum/queries";
import { getDb } from "@/server/db";
import { questions, topics } from "@/server/db/schema";
import { env } from "@/server/platform/env";
import { ANSWER_MODE_KEYS, ANSWER_MODES } from "./prompts";
import { getDoubtAllowance, isAiConfigured, listDoubtSessions } from "./doubts";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Data shared by the doubt pages. */
export async function getDoubtPageData(userId: string, prefill: { questionId?: string; topicId?: string } = {}) {
  const [sessions, allowance, topicList] = await Promise.all([listDoubtSessions(userId), getDoubtAllowance(userId), listAvailableTopics()]);
  let label: string | null = null;
  let questionId: string | null = null;
  let topicId = prefill.topicId && UUID.test(prefill.topicId) ? prefill.topicId : null;
  if (prefill.questionId && UUID.test(prefill.questionId)) {
    const [q] = await getDb()
      .select({ id: questions.id, usage: questions.usage, topicId: questions.topicId, topicName: topics.name })
      .from(questions)
      .innerJoin(topics, eq(topics.id, questions.topicId))
      .where(eq(questions.id, prefill.questionId));
    if (q) {
      questionId = q.id;
      topicId = q.topicId;
      label = `About a ${q.usage === "practice" ? "practice" : "test"} question · ${q.topicName}`;
    }
  }
  return {
    sessions,
    allowance,
    aiConfigured: isAiConfigured(),
    limit: env().AI_DAILY_DOUBT_LIMIT,
    topics: topicList.map((t) => ({ id: t.id, name: t.name, chapterName: t.chapterName, subjectName: t.subjectName })),
    modes: ANSWER_MODE_KEYS.map((k) => ({ value: k, label: ANSWER_MODES[k].label, short: ANSWER_MODES[k].short })),
    prefill: { questionId, topicId, label },
  };
}
