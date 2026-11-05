import { aliasedTable, and, asc, desc, eq, sql } from "drizzle-orm";
import { getDb } from "@/server/db";
import { chapters, contentItems, contentReviews, contentVersions, subjects, topics, users } from "@/server/db/schema";
import { notFound } from "@/server/platform/errors";

export async function listContentItems(filter: { status?: string; kind?: string } = {}) {
  const db = getDb();
  const latest = db
    .select({
      itemId: contentVersions.itemId,
      latestVersion: sql<number>`max(${contentVersions.versionNumber})`.as("latest_version"),
      pendingReview: sql<number>`count(*) filter (where ${contentVersions.status} = 'in_review')`.as("pending_review"),
      drafts: sql<number>`count(*) filter (where ${contentVersions.status} in ('draft', 'changes_requested'))`.as("drafts"),
      approved: sql<number>`count(*) filter (where ${contentVersions.status} = 'approved')`.as("approved"),
    })
    .from(contentVersions)
    .groupBy(contentVersions.itemId)
    .as("latest");
  const rows = await db
    .select({
      item: contentItems,
      chapterName: chapters.name,
      topicName: topics.name,
      topicOrder: topics.displayOrder,
      latestVersion: latest.latestVersion,
      pendingReview: latest.pendingReview,
      drafts: latest.drafts,
      approved: latest.approved,
    })
    .from(contentItems)
    .innerJoin(chapters, eq(chapters.id, contentItems.chapterId))
    .leftJoin(topics, eq(topics.id, contentItems.topicId))
    .leftJoin(latest, eq(latest.itemId, contentItems.id))
    .orderBy(asc(chapters.displayOrder), asc(topics.displayOrder), asc(contentItems.kind));
  return rows
    .map((r) => ({ ...r, pendingReview: Number(r.pendingReview ?? 0), drafts: Number(r.drafts ?? 0), approved: Number(r.approved ?? 0) }))
    .filter((r) => (filter.kind ? r.item.kind === filter.kind : true))
    .filter((r) => {
      if (filter.status === "in_review") return r.pendingReview > 0;
      if (filter.status === "draft") return r.drafts > 0;
      if (filter.status === "approved") return r.approved > 0;
      return true;
    });
}

export async function getContentItemDetail(itemId: string) {
  const db = getDb();
  const [row] = await db
    .select({ item: contentItems, chapterName: chapters.name, chapterSlug: chapters.slug, subjectSlug: subjects.slug, topicName: topics.name, topicSlug: topics.slug })
    .from(contentItems)
    .innerJoin(chapters, eq(chapters.id, contentItems.chapterId))
    .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
    .leftJoin(topics, eq(topics.id, contentItems.topicId))
    .where(eq(contentItems.id, itemId));
  if (!row) throw notFound("Content item");
  const author = aliasedTable(users, "author");
  const reviewer = aliasedTable(users, "reviewer");
  const versions = await db
    .select({ version: contentVersions, authorName: author.name, reviewerName: reviewer.name })
    .from(contentVersions)
    .leftJoin(author, eq(author.id, contentVersions.authorId))
    .leftJoin(reviewer, eq(reviewer.id, contentVersions.reviewedById))
    .where(eq(contentVersions.itemId, itemId))
    .orderBy(desc(contentVersions.versionNumber));
  return { ...row, versions };
}

export async function getContentVersion(versionId: string) {
  const db = getDb();
  const author = aliasedTable(users, "author");
  const [row] = await db
    .select({ version: contentVersions, item: contentItems, authorName: author.name })
    .from(contentVersions)
    .innerJoin(contentItems, eq(contentItems.id, contentVersions.itemId))
    .leftJoin(author, eq(author.id, contentVersions.authorId))
    .where(eq(contentVersions.id, versionId));
  if (!row) throw notFound("Content version");
  const reviews = await db
    .select({ review: contentReviews, reviewerName: users.name })
    .from(contentReviews)
    .leftJoin(users, eq(users.id, contentReviews.reviewerId))
    .where(and(eq(contentReviews.targetType, "content_version"), eq(contentReviews.targetId, versionId)))
    .orderBy(desc(contentReviews.createdAt));
  const published = row.item.publishedVersionId && row.item.publishedVersionId !== versionId
    ? (await db.select().from(contentVersions).where(eq(contentVersions.id, row.item.publishedVersionId)))[0] ?? null
    : null;
  return { ...row, reviews, published };
}
