import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { PracticeMcq } from "@/lib/db-types";
import { PageShell } from "@/components/admin/page-shell";
import { PageHeader } from "@/components/admin/ui";
import { McqEditor } from "../../topics/[id]/practice/mcq-editor";

export const metadata: Metadata = { title: "Edit MCQ" };

export default function EditMcqPage({ params }: PageProps<"/admin/practice/[id]">) {
  return (
    <PageShell>
      <EditMcq params={params} />
    </PageShell>
  );
}

async function EditMcq({ params }: { params: PageProps<"/admin/practice/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  const mcq = await db.one<PracticeMcq & { topicName: string }>(
    "SELECT m.*, t.name AS topicName FROM practice_mcqs m JOIN topics t ON t.id = m.topicId WHERE m.id = ?",
    [id],
  );
  if (!mcq) notFound();
  const tags = await db.query<{ tag: string }>(
    "SELECT DISTINCT tag FROM practice_mcqs WHERE topicId = ? AND tag IS NOT NULL ORDER BY tag",
    [mcq.topicId],
  );

  return (
    <>
      <PageHeader back={{ href: `/admin/topics/${mcq.topicId}`, label: mcq.topicName }} eyebrow="Practice MCQ" title={`MCQ #${mcq.order}`} />
      <McqEditor key={mcq.id} topicId={mcq.topicId} topicName={mcq.topicName} initial={mcq} tags={tags.map((t) => t.tag)} />
    </>
  );
}
