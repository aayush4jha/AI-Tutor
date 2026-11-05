import { aliasedTable, and, asc, count, desc, eq, ilike, inArray, or, type SQL, sql } from "drizzle-orm";
import { getDb } from "@/server/db";
import { chapters, contentReviews, questions, questionVersions, testQuestions, tests, topics, users } from "@/server/db/schema";
import { notFound } from "@/server/platform/errors";
import { loadQuestionVersions } from "./questions";

export const QUESTION_PAGE_SIZE = 25;

export async function listQuestions(filter: { topicId?: string; usage?: string; type?: string; q?: string; status?: string; page?: number }) {
  const db = getDb();
  const page = Math.max(1, filter.page ?? 1);
  const latestVersion = db
    .select({
      questionId: questionVersions.questionId,
      maxVersion: sql<number>`max(${questionVersions.versionNumber})`.as("max_version"),
      pending: sql<number>`count(*) filter (where ${questionVersions.status} = 'in_review')`.as("pending"),
      drafts: sql<number>`count(*) filter (where ${questionVersions.status} in ('draft', 'changes_requested'))`.as("drafts"),
    })
    .from(questionVersions)
    .groupBy(questionVersions.questionId)
    .as("lv");
  const published = aliasedTable(questionVersions, "pv");
  const conditions: SQL[] = [];
  if (filter.topicId) conditions.push(eq(questions.topicId, filter.topicId));
  if (filter.usage === "practice" || filter.usage === "assessment") conditions.push(eq(questions.usage, filter.usage));
  if (filter.type) conditions.push(sql`${published.type} = ${filter.type}`);
  if (filter.q) conditions.push(or(ilike(questions.key, `%${filter.q}%`), ilike(published.stem, `%${filter.q}%`))!);
  if (filter.status === "in_review") conditions.push(sql`${latestVersion.pending} > 0`);
  if (filter.status === "draft") conditions.push(sql`${latestVersion.drafts} > 0`);
  const where = conditions.length ? and(...conditions) : undefined;

  const base = db
    .select({
      id: questions.id,
      key: questions.key,
      usage: questions.usage,
      source: questions.source,
      topicName: topics.name,
      chapterName: chapters.name,
      type: published.type,
      difficulty: published.difficulty,
      stem: published.stem,
      publishedVersion: published.versionNumber,
      maxVersion: latestVersion.maxVersion,
      pending: latestVersion.pending,
      drafts: latestVersion.drafts,
    })
    .from(questions)
    .innerJoin(topics, eq(topics.id, questions.topicId))
    .innerJoin(chapters, eq(chapters.id, questions.chapterId))
    .leftJoin(published, eq(published.id, questions.publishedVersionId))
    .leftJoin(latestVersion, eq(latestVersion.questionId, questions.id))
    .where(where);
  const rows = await base.orderBy(asc(chapters.displayOrder), asc(topics.displayOrder), asc(questions.key)).limit(QUESTION_PAGE_SIZE).offset((page - 1) * QUESTION_PAGE_SIZE);
  const [total] = await db
    .select({ n: count() })
    .from(questions)
    .innerJoin(topics, eq(topics.id, questions.topicId))
    .leftJoin(published, eq(published.id, questions.publishedVersionId))
    .leftJoin(latestVersion, eq(latestVersion.questionId, questions.id))
    .where(where);
  return {
    rows: rows.map((r) => ({ ...r, pending: Number(r.pending ?? 0), drafts: Number(r.drafts ?? 0) })),
    total: total?.n ?? 0,
    page,
    pageCount: Math.max(1, Math.ceil((total?.n ?? 0) / QUESTION_PAGE_SIZE)),
  };
}

export async function getQuestionDetail(questionId: string) {
  const db = getDb();
  const [row] = await db
    .select({ question: questions, topicName: topics.name, chapterName: chapters.name })
    .from(questions)
    .innerJoin(topics, eq(topics.id, questions.topicId))
    .innerJoin(chapters, eq(chapters.id, questions.chapterId))
    .where(eq(questions.id, questionId));
  if (!row) throw notFound("Question");
  const author = aliasedTable(users, "author");
  const reviewer = aliasedTable(users, "reviewer");
  const versions = await db
    .select({ version: questionVersions, authorName: author.name, reviewerName: reviewer.name })
    .from(questionVersions)
    .leftJoin(author, eq(author.id, questionVersions.authorId))
    .leftJoin(reviewer, eq(reviewer.id, questionVersions.reviewedById))
    .where(eq(questionVersions.questionId, questionId))
    .orderBy(desc(questionVersions.versionNumber));
  const loaded = await loadQuestionVersions(db, versions.map((v) => v.version.id));
  const reviews = versions.length
    ? await db
        .select({ review: contentReviews, reviewerName: users.name })
        .from(contentReviews)
        .leftJoin(users, eq(users.id, contentReviews.reviewerId))
        .where(and(eq(contentReviews.targetType, "question_version"), inArray(contentReviews.targetId, versions.map((v) => v.version.id))))
        .orderBy(desc(contentReviews.createdAt))
    : [];
  const usedIn = await db
    .select({ testTitle: tests.title, versionId: testQuestions.questionVersionId })
    .from(testQuestions)
    .innerJoin(tests, eq(tests.id, testQuestions.testId))
    .where(eq(testQuestions.questionId, questionId));
  return { ...row, versions: versions.map((v) => ({ ...v, loaded: loaded.get(v.version.id)! })), reviews, usedIn };
}
