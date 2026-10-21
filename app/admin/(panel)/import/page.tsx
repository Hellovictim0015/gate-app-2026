import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Paper, Topic } from "@/lib/db-types";
import { paperLabel } from "@/lib/shifts";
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
    db.query<Paper & { branchCode: string; branchName: string; questionCount: number }>(
      `SELECT p.*, b.code AS branchCode, b.name AS branchName,
              (SELECT COUNT(*) FROM questions q WHERE q.paperId = p.id) AS questionCount
         FROM papers p JOIN branches b ON b.id = p.branchId
        ORDER BY b.\`order\`, p.year DESC, p.shift`,
    ),
    db.query<Topic & { branchCode: string; examYear: number; subjectName: string; mcqCount: number }>(
      `SELECT t.*, b.code AS branchCode, c.examYear, su.name AS subjectName,
              (SELECT COUNT(*) FROM practice_mcqs m WHERE m.topicId = t.id) AS mcqCount
         FROM topics t
         JOIN subjects su ON su.id = t.subjectId
         JOIN course_sections s ON s.id = su.sectionId
         JOIN courses c ON c.id = s.courseId
         JOIN branches b ON b.id = c.branchId
        ORDER BY c.examYear DESC, s.\`order\`, su.\`order\`, t.\`order\``,
    ),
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
          group: `${p.branchCode} · ${p.branchName}`,
          label: `${paperLabel(p.branchCode, p.year, p.shift)} (${p.questionCount}/${p.totalQuestions})`,
        }))}
        topics={topics.map((t) => ({
          id: t.id,
          group: `${t.branchCode} ${t.examYear} · ${t.subjectName}`,
          label: `${t.name} (${t.mcqCount} MCQs)`,
        }))}
      />
    </>
  );
}
