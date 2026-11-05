import { Sigma } from "lucide-react";
import type { Metadata } from "next";
import { PrintButton } from "@/components/client/print-button";
import { Markdown } from "@/components/content/markdown";
import { Card, CardBody } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Breadcrumbs, PageHeader } from "@/components/ui/page-header";
import { requireStudent } from "@/server/auth/current-user";
import { getChapterBySlugs, getPublishedMaterial } from "@/server/curriculum/queries";
import { orNotFound } from "@/server/platform/page";

export const metadata: Metadata = { title: "Formula sheet" };

export default async function FormulaSheetPage({ params }: { params: Promise<{ subject: string; chapter: string }> }) {
  await requireStudent("/learn");
  const { subject, chapter } = await params;
  const row = await orNotFound(getChapterBySlugs(subject, chapter));
  const sheet = await getPublishedMaterial(row.chapter.id, "formula_sheet", null);
  return (
    <div className="mx-auto max-w-4xl">
      <Breadcrumbs
        items={[
          { label: "Syllabus", href: "/learn" },
          { label: row.subject.name, href: `/learn/${subject}` },
          { label: row.chapter.name, href: `/learn/${subject}/${chapter}` },
          { label: "Formula sheet" },
        ]}
      />
      <PageHeader title={`${row.chapter.name}: formula sheet`} description="Everything worth memorising for this chapter, on one page." actions={sheet ? <PrintButton /> : undefined} />
      {sheet ? (
        <Card>
          <CardBody className="p-6 sm:p-8">
            <Markdown>{sheet.markdown}</Markdown>
          </CardBody>
        </Card>
      ) : (
        <EmptyState icon={Sigma} title="The formula sheet is being prepared" />
      )}
    </div>
  );
}
