import { and, eq } from "drizzle-orm";
import { beforeAll, describe, expect, it } from "vitest";
import type { LessonBody } from "@/lib/content/schemas";
import { searchPublishedContent } from "@/server/content/search";
import {
  createContentDraft,
  publishContentVersion,
  reviewContentVersion,
  submitContentForReview,
  updateContentDraft,
} from "@/server/content/workflow";
import { getDb } from "@/server/db";
import { auditLogs, contentItems, contentVersions, topics } from "@/server/db/schema";
import { createTestDatabase } from "../support/test-db";

type Actor = { id: string; role: "educator" | "reviewer" | "admin" };
let educator: Actor, reviewer: Actor, admin: Actor;
let lessonItemId: string;

beforeAll(async () => {
  const { seed } = await createTestDatabase();
  educator = { id: seed.users.educator, role: "educator" };
  reviewer = { id: seed.users.reviewer, role: "reviewer" };
  admin = { id: seed.users.admin, role: "admin" };
  const [topic] = await getDb().select().from(topics).where(eq(topics.slug, "free-fall"));
  const [item] = await getDb()
    .select()
    .from(contentItems)
    .where(and(eq(contentItems.topicId, topic!.id), eq(contentItems.kind, "lesson")));
  lessonItemId = item!.id;
});

describe("content review workflow", () => {
  it("runs draft → automated checks → separate review → publish, archiving the old version", async () => {
    const [original] = await getDb().select().from(contentItems).where(eq(contentItems.id, lessonItemId));
    const draft = await createContentDraft(educator, lessonItemId);
    expect(draft.status).toBe("draft");
    expect(draft.versionNumber).toBe(2);
    expect(draft.provenance).toBe("ai_assisted"); // human edit of AI-drafted material

    const body = draft.body as LessonBody;
    const broken = { ...body, overview: "Broken maths: $\\frac{1}{2$" };
    await updateContentDraft(educator, draft.id, { title: draft.title, body: broken, changeNote: "Tighten the overview" });
    await expect(submitContentForReview(educator, draft.id)).rejects.toThrow(/Automated checks failed/);

    const fixed = { ...body, overview: `${body.overview} Includes the *zebra crossing* drop-test example.` };
    await updateContentDraft(educator, draft.id, { title: draft.title, body: fixed, changeNote: "Tighten the overview" });
    const checks = await submitContentForReview(educator, draft.id);
    expect(checks.every((c) => c.passed)).toBe(true);

    await expect(publishContentVersion(reviewer, draft.id)).rejects.toThrow(/approved/);
    await expect(reviewContentVersion(reviewer, draft.id, "changes_requested", "")).rejects.toThrow(/Explain/);
    await reviewContentVersion(reviewer, draft.id, "approved", "Accurate and clear.");
    await publishContentVersion(reviewer, draft.id);

    const [item] = await getDb().select().from(contentItems).where(eq(contentItems.id, lessonItemId));
    expect(item!.publishedVersionId).toBe(draft.id);
    const [old] = await getDb().select().from(contentVersions).where(eq(contentVersions.id, original!.publishedVersionId!));
    expect(old!.status).toBe("archived");

    const hits = await searchPublishedContent("zebra crossing");
    expect(hits[0]?.itemId).toBe(lessonItemId);

    const logs = await getDb().select().from(auditLogs).where(eq(auditLogs.entityId, lessonItemId));
    expect(logs.some((l) => l.action === "content.published")).toBe(true);
  });

  it("enforces the four-eyes rule even for admins", async () => {
    const draft = await createContentDraft(admin, lessonItemId);
    await updateContentDraft(admin, draft.id, { title: draft.title, body: draft.body, changeNote: "No-op edit for the test" });
    await submitContentForReview(admin, draft.id);
    await expect(reviewContentVersion(admin, draft.id, "approved", null)).rejects.toThrow(/you authored/);
  });

  it("stops other authors from editing someone else's draft, and students from authoring", async () => {
    const draft = await createContentDraft(educator, lessonItemId);
    const otherEducator = { id: reviewer.id, role: "educator" as const };
    await expect(updateContentDraft(otherEducator, draft.id, { title: "x", body: draft.body, changeNote: null })).rejects.toThrow(/author/);
    await expect(createContentDraft({ id: educator.id, role: "student" } as never, lessonItemId)).rejects.toThrow(/permission/);
  });
});
