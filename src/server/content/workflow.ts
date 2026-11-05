import { and, desc, eq, max, ne } from "drizzle-orm";
import { bodySchemaFor, type ContentKind } from "@/lib/content/schemas";
import { assertCan, type Actor } from "@/server/auth/permissions";
import { type Executor, getDb } from "@/server/db";
import { contentItems, contentReviews, contentVersions } from "@/server/db/schema";
import { recordAudit } from "@/server/governance/audit";
import { env } from "@/server/platform/env";
import { conflict, forbidden, invalid, notFound } from "@/server/platform/errors";
import { allPassed, runContentChecks } from "./checks";
import { indexPublishedVersion } from "./search";

type Version = typeof contentVersions.$inferSelect;
type Item = typeof contentItems.$inferSelect;

const EDITABLE: Version["status"][] = ["draft", "changes_requested"];

async function loadVersion(tx: Executor, versionId: string): Promise<{ version: Version; item: Item }> {
  const [row] = await tx
    .select({ version: contentVersions, item: contentItems })
    .from(contentVersions)
    .innerJoin(contentItems, eq(contentItems.id, contentVersions.itemId))
    .where(eq(contentVersions.id, versionId))
    .limit(1);
  if (!row) throw notFound("Content version");
  return row;
}

/** New draft copied from the published version (or the latest version if none is published). */
export async function createContentDraft(actor: Actor, itemId: string) {
  assertCan(actor, "content.author");
  return getDb().transaction(async (tx) => {
    const [item] = await tx.select().from(contentItems).where(eq(contentItems.id, itemId)).limit(1);
    if (!item) throw notFound("Content item");
    const [base] = item.publishedVersionId
      ? await tx.select().from(contentVersions).where(eq(contentVersions.id, item.publishedVersionId))
      : await tx.select().from(contentVersions).where(eq(contentVersions.itemId, itemId)).orderBy(desc(contentVersions.versionNumber)).limit(1);
    if (!base) throw notFound("Base version");
    const [{ latest }] = (await tx
      .select({ latest: max(contentVersions.versionNumber) })
      .from(contentVersions)
      .where(eq(contentVersions.itemId, itemId))) as [{ latest: number | null }];
    const [draft] = await tx
      .insert(contentVersions)
      .values({
        itemId,
        versionNumber: (latest ?? 0) + 1,
        status: "draft",
        // A human edit of AI-drafted material is AI-assisted; a human edit of human work stays human.
        provenance: base.provenance === "human" ? "human" : "ai_assisted",
        title: base.title,
        body: base.body,
        authorId: actor.id,
        changeNote: null,
      })
      .returning();
    await recordAudit(tx, {
      actorId: actor.id,
      action: "content.draft_created",
      entityType: "content_version",
      entityId: draft!.id,
      summary: `Draft v${draft!.versionNumber} of "${item.title}" created from v${base.versionNumber}`,
    });
    return draft!;
  });
}

export async function updateContentDraft(
  actor: Actor,
  versionId: string,
  input: { title: string; body: unknown; changeNote: string | null },
) {
  assertCan(actor, "content.author");
  return getDb().transaction(async (tx) => {
    const { version, item } = await loadVersion(tx, versionId);
    if (!EDITABLE.includes(version.status)) throw conflict("Only drafts can be edited. Create a new draft instead.");
    if (version.authorId !== actor.id && actor.role !== "admin") throw forbidden("Only the draft's author can edit it.");
    const parsed = bodySchemaFor(item.kind).safeParse(input.body);
    if (!parsed.success) {
      throw invalid("The content structure is invalid.", {
        issues: parsed.error.issues.slice(0, 10).map((i) => `${i.path.join(".")}: ${i.message}`),
      });
    }
    const title = input.title.trim();
    if (!title) throw invalid("Title is required.");
    const [updated] = await tx
      .update(contentVersions)
      .set({ title, body: parsed.data, changeNote: input.changeNote?.trim() || null, status: "draft" })
      .where(eq(contentVersions.id, versionId))
      .returning();
    return updated!;
  });
}

export async function submitContentForReview(actor: Actor, versionId: string) {
  assertCan(actor, "content.author");
  return getDb().transaction(async (tx) => {
    const { version, item } = await loadVersion(tx, versionId);
    if (!EDITABLE.includes(version.status)) throw conflict("This version is not a draft.");
    if (version.authorId !== actor.id && actor.role !== "admin") throw forbidden("Only the draft's author can submit it.");
    if (!version.changeNote) throw invalid("Add a change note describing what changed and why.");
    const checks = runContentChecks(item.kind, version.title, version.body);
    if (!allPassed(checks)) {
      throw invalid("Automated checks failed. Fix the issues before submitting.", { checks });
    }
    await tx.update(contentVersions).set({ status: "in_review", submittedAt: new Date() }).where(eq(contentVersions.id, versionId));
    await recordAudit(tx, {
      actorId: actor.id,
      action: "content.submitted",
      entityType: "content_version",
      entityId: versionId,
      summary: `v${version.versionNumber} of "${item.title}" submitted for review`,
    });
    return checks;
  });
}

export async function reviewContentVersion(
  actor: Actor,
  versionId: string,
  decision: "approved" | "changes_requested",
  notes: string | null,
) {
  assertCan(actor, "content.review");
  return getDb().transaction(async (tx) => {
    const { version, item } = await loadVersion(tx, versionId);
    if (version.status !== "in_review") throw conflict("Only versions in review can be reviewed.");
    if (env().REQUIRE_SEPARATE_REVIEWER && version.authorId === actor.id) {
      throw forbidden("You can't review a version you authored. Ask another reviewer.");
    }
    if (decision === "changes_requested" && !notes?.trim()) throw invalid("Explain what needs to change.");
    const checks = runContentChecks(item.kind, version.title, version.body);
    await tx
      .update(contentVersions)
      .set({ status: decision, reviewedById: actor.id, reviewedAt: new Date(), reviewNote: notes?.trim() || null })
      .where(eq(contentVersions.id, versionId));
    await tx.insert(contentReviews).values({
      targetType: "content_version",
      targetId: versionId,
      reviewerId: actor.id,
      decision,
      notes: notes?.trim() || null,
      automatedChecks: checks,
    });
    await recordAudit(tx, {
      actorId: actor.id,
      action: `content.${decision}`,
      entityType: "content_version",
      entityId: versionId,
      summary: `v${version.versionNumber} of "${item.title}" ${decision === "approved" ? "approved" : "sent back for changes"}`,
    });
  });
}

/** Publishes an approved version, archives the previous one, and refreshes the search index. */
export async function publishContentVersion(actor: Actor, versionId: string, tx?: Executor) {
  assertCan(actor, "content.publish");
  const run = async (t: Executor) => {
    const { version, item } = await loadVersion(t, versionId);
    if (version.status !== "approved") throw conflict("Only approved versions can be published.");
    const previous = item.publishedVersionId;
    await t
      .update(contentVersions)
      .set({ status: "archived" })
      .where(and(eq(contentVersions.itemId, item.id), eq(contentVersions.status, "published"), ne(contentVersions.id, versionId)));
    await t.update(contentVersions).set({ status: "published", publishedAt: new Date() }).where(eq(contentVersions.id, versionId));
    await t.update(contentItems).set({ publishedVersionId: versionId, title: version.title }).where(eq(contentItems.id, item.id));
    await indexPublishedVersion(t, {
      versionId,
      itemId: item.id,
      chapterId: item.chapterId,
      topicId: item.topicId,
      kind: item.kind as ContentKind,
      title: version.title,
      body: version.body,
    });
    await recordAudit(t, {
      actorId: actor.id,
      action: "content.published",
      entityType: "content_item",
      entityId: item.id,
      summary: `Published v${version.versionNumber} of "${version.title}"`,
      before: previous ? { publishedVersionId: previous } : null,
      after: { publishedVersionId: versionId },
    });
  };
  return tx ? run(tx) : getDb().transaction(run);
}

export async function discardContentDraft(actor: Actor, versionId: string) {
  assertCan(actor, "content.author");
  return getDb().transaction(async (tx) => {
    const { version, item } = await loadVersion(tx, versionId);
    if (!EDITABLE.includes(version.status)) throw conflict("Only drafts can be discarded.");
    if (version.authorId !== actor.id && actor.role !== "admin") throw forbidden("Only the draft's author can discard it.");
    await tx.delete(contentVersions).where(eq(contentVersions.id, versionId));
    await recordAudit(tx, {
      actorId: actor.id,
      action: "content.draft_discarded",
      entityType: "content_item",
      entityId: item.id,
      summary: `Discarded draft v${version.versionNumber} of "${item.title}"`,
    });
  });
}
