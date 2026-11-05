/** Central route builders so links stay consistent across pages, recommendations and AI source links. */
export const routes = {
  subject: (subject: string) => `/learn/${subject}`,
  chapter: (subject: string, chapter: string) => `/learn/${subject}/${chapter}`,
  topic: (subject: string, chapter: string, topic: string) => `/learn/${subject}/${chapter}/${topic}`,
  topicLecture: (subject: string, chapter: string, topic: string) => `/learn/${subject}/${chapter}/${topic}/lecture`,
  topicNotes: (subject: string, chapter: string, topic: string) => `/learn/${subject}/${chapter}/${topic}/notes`,
  topicPractice: (subject: string, chapter: string, topic: string) => `/learn/${subject}/${chapter}/${topic}/practice`,
  formulas: (subject: string, chapter: string) => `/learn/${subject}/${chapter}/formulas`,
  test: (testId: string) => `/tests/${testId}`,
  exam: (attemptId: string) => `/exam/${attemptId}`,
  analysis: (attemptId: string) => `/tests/attempts/${attemptId}`,
  doubt: (sessionId: string) => `/doubts/${sessionId}`,
  planner: "/planner",
  plannerDay: (date: string) => `/planner?day=${date}`,
};
