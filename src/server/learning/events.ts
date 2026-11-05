import type { Executor } from "@/server/db";
import { learningEvents } from "@/server/db/schema";

export type LearningEventType =
  | "lesson_opened"
  | "lesson_section_reached"
  | "lesson_check_answered"
  | "lesson_completed"
  | "lecture_started"
  | "lecture_completed"
  | "lecture_check_answered"
  | "notes_viewed"
  | "practice_answered"
  | "practice_hint_revealed"
  | "test_started"
  | "test_submitted"
  | "doubt_asked";

export async function recordEvent(
  executor: Executor,
  event: {
    userId: string;
    type: LearningEventType;
    chapterId?: string | null;
    topicId?: string | null;
    entityId?: string | null;
    payload?: Record<string, unknown>;
  },
) {
  await executor.insert(learningEvents).values({
    userId: event.userId,
    type: event.type,
    chapterId: event.chapterId ?? null,
    topicId: event.topicId ?? null,
    entityId: event.entityId ?? null,
    payload: event.payload ?? {},
  });
}
