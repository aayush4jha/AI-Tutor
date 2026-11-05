import { notFound } from "next/navigation";
import { ExamFilter, SubjectSyllabus } from "@/components/learn/syllabus-browser";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { requireStudent } from "@/server/auth/current-user";
import { getCatalog } from "@/server/curriculum/queries";

export default async function SubjectPage({ params, searchParams }: { params: Promise<{ subject: string }>; searchParams: Promise<{ exam?: string }> }) {
  const user = await requireStudent("/learn");
  const [{ subject: slug }, { exam: rawExam }] = await Promise.all([params, searchParams]);
  const exam = rawExam === "jee_main" || rawExam === "jee_advanced" ? rawExam : "all";
  const subject = (await getCatalog(user.id)).subjects.find((s) => s.slug === slug);
  if (!subject) notFound();
  return (
    <div className="mx-auto max-w-5xl">
      <Breadcrumbs items={[{ label: "Syllabus", href: "/learn" }, { label: subject.name }]} />
      <PageHeader title={subject.name} actions={<ExamFilter current={exam} basePath={`/learn/${slug}`} />} />
      <SubjectSyllabus subject={subject} exam={exam} />
    </div>
  );
}
