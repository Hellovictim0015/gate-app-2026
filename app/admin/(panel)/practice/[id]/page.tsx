import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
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
  const mcq = await db.practiceMcq.findUnique({ where: { id }, include: { topic: true } });
  if (!mcq) notFound();
  const tags = await db.practiceMcq.findMany({ where: { topicId: mcq.topicId, tag: { not: null } }, distinct: ["tag"], select: { tag: true } });

  return (
    <>
      <PageHeader back={{ href: `/admin/topics/${mcq.topicId}`, label: mcq.topic.name }} eyebrow="Practice MCQ" title={`MCQ #${mcq.order}`} />
      <McqEditor key={mcq.id} topicId={mcq.topicId} topicName={mcq.topic.name} initial={mcq} tags={tags.map((t) => t.tag!)} />
    </>
  );
}
