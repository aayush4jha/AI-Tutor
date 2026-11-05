import { and, eq, sql } from "drizzle-orm";
import { type ContentKind, searchTextFragments } from "@/lib/content/schemas";
import { markdownToPlainText } from "@/lib/markdown/math-check";
import { routes } from "@/lib/routes";
import { type Executor, getDb } from "@/server/db";
import { chapters, contentItems, contentSearch, subjects, topics } from "@/server/db/schema";

export async function indexPublishedVersion(
  tx: Executor,
  args: { versionId: string; itemId: string; chapterId: string; topicId: string | null; kind: ContentKind; title: string; body: unknown },
) {
  const bodyText = searchTextFragments(args.kind, args.body)
    .map((text) => markdownToPlainText(text))
    .join("\n")
    .slice(0, 200_000);
  await tx.delete(contentSearch).where(eq(contentSearch.itemId, args.itemId));
  await tx.insert(contentSearch).values({
    contentVersionId: args.versionId,
    itemId: args.itemId,
    chapterId: args.chapterId,
    topicId: args.topicId,
    kind: args.kind,
    title: args.title,
    bodyText,
  });
}

export type SearchHit = {
  itemId: string;
  kind: ContentKind;
  title: string;
  href: string;
  excerpt: string;
  topicId: string | null;
  topicName: string | null;
  chapterName: string;
  rank: number;
};

/** Words of 3+ letters/digits joined with OR: long student questions should still match relevant material. */
export function toOrQuery(text: string): string | null {
  const words = [...new Set(text.toLowerCase().match(/[a-z][a-z0-9]{2,}/g) ?? [])].slice(0, 40);
  return words.length ? words.join(" | ") : null;
}

export async function searchPublishedContent(
  text: string,
  options: { topicId?: string | null; limit?: number } = {},
): Promise<SearchHit[]> {
  const query = toOrQuery(text);
  if (!query) return [];
  const tsQuery = sql`to_tsquery('english', ${query})`;
  // A selected topic is a strong signal: boost it rather than filter, so cross-topic doubts still find material.
  const boost = options.topicId ? sql`case when ${contentSearch.topicId} = ${options.topicId} then 2.0 else 1.0 end` : sql`1.0`;
  const rank = sql<number>`ts_rank(${contentSearch.document}, ${tsQuery}) * ${boost}`;
  const rows = await getDb()
    .select({
      itemId: contentSearch.itemId,
      kind: contentSearch.kind,
      title: contentSearch.title,
      excerpt: sql<string>`ts_headline('english', ${contentSearch.bodyText}, ${tsQuery}, 'MaxWords=60, MinWords=25, MaxFragments=2')`,
      topicId: contentSearch.topicId,
      topicSlug: topics.slug,
      topicName: topics.name,
      chapterSlug: chapters.slug,
      chapterName: chapters.name,
      subjectSlug: subjects.slug,
      rank,
    })
    .from(contentSearch)
    .innerJoin(contentItems, eq(contentItems.id, contentSearch.itemId))
    .innerJoin(chapters, eq(chapters.id, contentSearch.chapterId))
    .innerJoin(subjects, eq(subjects.id, chapters.subjectId))
    .leftJoin(topics, eq(topics.id, contentSearch.topicId))
    .where(and(sql`${contentSearch.document} @@ ${tsQuery}`, sql`${contentItems.publishedVersionId} = ${contentSearch.contentVersionId}`))
    .orderBy(sql`${rank} desc`)
    .limit(options.limit ?? 5);

  return rows.map((r) => {
    let href = routes.chapter(r.subjectSlug, r.chapterSlug);
    if (r.kind === "formula_sheet") href = routes.formulas(r.subjectSlug, r.chapterSlug);
    else if (r.topicSlug && r.kind === "lecture") href = routes.topicLecture(r.subjectSlug, r.chapterSlug, r.topicSlug);
    else if (r.topicSlug && r.kind === "lesson") href = routes.topic(r.subjectSlug, r.chapterSlug, r.topicSlug);
    else if (r.topicSlug) href = routes.topicNotes(r.subjectSlug, r.chapterSlug, r.topicSlug);
    return {
      itemId: r.itemId,
      kind: r.kind,
      title: r.title,
      href,
      excerpt: r.excerpt.replace(/<\/?b>/g, ""),
      topicId: r.topicId,
      topicName: r.topicName,
      chapterName: r.chapterName,
      rank: Number(r.rank),
    };
  });
}
