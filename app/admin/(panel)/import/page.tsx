import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { PageShell } from "@/components/admin/page-shell";
import { PageHeader } from "@/components/admin/ui";
import { Importer } from "./importer";

export const metadata: Metadata = { title: "Bulk import" };

export default function ImportPage({ searchParams }: PageProps<"/admin/import">) {
  return (
    <PageShell>
      <Import searchParams={searchParams} />
    </PageShell>
  );
}

async function Import({ searchParams }: { searchParams: PageProps<"/admin/import">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const [papers, topics] = await Promise.all([
    db.paper.findMany({
      include: { branch: true, _count: { select: { questions: true } } },
      orderBy: [{ branch: { order: "asc" } }, { year: "desc" }, { session: "asc" }],
    }),
    db.topic.findMany({
      include: { subject: { include: { section: { include: { course: { include: { branch: true } } } } } }, _count: { select: { practiceMcqs: true } } },
      orderBy: [{ subject: { section: { course: { examYear: "desc" } } } }, { subject: { section: { order: "asc" } } }, { subject: { order: "asc" } }, { order: "asc" }],
    }),
  ]);

  const initialPaper = typeof sp.paper === "string" ? sp.paper : undefined;
  const initialTopic = typeof sp.topic === "string" ? sp.topic : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Tools"
        title="Bulk import"
        description="Upload a CSV or JSON file, check it row by row, then import. Nothing is written until you press Import."
      />
      <Importer
        initialKind={initialTopic ? "practice" : "questions"}
        initialTarget={initialTopic ?? initialPaper ?? ""}
        papers={papers.map((p) => ({
          id: p.id,
          group: `${p.branch.code} · ${p.branch.name}`,
          label: `${p.branch.code} ${p.year}${p.session > 1 ? ` set ${p.session}` : ""} (${p._count.questions}/${p.totalQuestions})`,
        }))}
        topics={topics.map((t) => ({
          id: t.id,
          group: `${t.subject.section.course.branch.code} ${t.subject.section.course.examYear} · ${t.subject.name}`,
          label: `${t.name} (${t._count.practiceMcqs} MCQs)`,
        }))}
      />
    </>
  );
}
