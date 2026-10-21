import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Topic } from "@/lib/db-types";
import { PageShell } from "@/components/admin/page-shell";
import { PageHeader } from "@/components/admin/ui";
import { McqEditor } from "../mcq-editor";

export const metadata: Metadata = { title: "New MCQ" };

export default function NewMcqPage({ params }: PageProps<"/admin/topics/[id]/practice/new">) {
  return (
    <PageShell>
      <NewMcq params={params} />
    </PageShell>
  );
}

async function NewMcq({ params }: { params: PageProps<"/admin/topics/[id]/practice/new">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  const topic = await db.one<Topic>("SELECT * FROM topics WHERE id = ?", [id]);
  if (!topic) notFound();
  const tags = await db.query<{ tag: string }>(
    "SELECT DISTINCT tag FROM practice_mcqs WHERE topicId = ? AND tag IS NOT NULL ORDER BY tag",
    [id],
  );

  return (
    <>
      <PageHeader back={{ href: `/admin/topics/${id}`, label: topic.name }} eyebrow="Practice MCQ" title="New MCQ" />
      <McqEditor topicId={id} topicName={topic.name} initial={null} tags={tags.map((t) => t.tag)} />
    </>
  );
}
