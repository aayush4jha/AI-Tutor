import { getChapterTopics, getPublishedMaterial, getTopicPage } from "./queries";

/** Everything a topic page (lesson, notes or practice tab) needs, for one student. */
export async function getTopicContext(subject: string, chapter: string, topic: string, userId: string) {
  const page = await getTopicPage(subject, chapter, topic);
  const [siblings, notes] = await Promise.all([
    getChapterTopics(page.chapter.id, subject, chapter, userId),
    getPublishedMaterial(page.chapter.id, "concept_notes", page.topic.id),
  ]);
  const self = siblings.find((t) => t.id === page.topic.id)!;
  return { ...page, self, notes, base: self.href };
}
