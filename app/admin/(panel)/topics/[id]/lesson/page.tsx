import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Lesson as LessonRow, Topic } from "@/lib/db-types";
import { lessonBlocks, type LessonBlock } from "@/lib/validation/content";
import { PageShell } from "@/components/admin/page-shell";
import { PageHeader } from "@/components/admin/ui";
import { ActionButton } from "@/components/admin/forms";
import { deleteLesson } from "@/lib/admin/actions/courses";
import { LessonEditor } from "./lesson-editor";

export const metadata: Metadata = { title: "Lesson" };

export default function LessonPage({ params }: PageProps<"/admin/topics/[id]/lesson">) {
  return (
    <PageShell>
      <Lesson params={params} />
    </PageShell>
  );
}

async function Lesson({ params }: { params: PageProps<"/admin/topics/[id]/lesson">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  const topic = await db.one<Topic & { subjectName: string }>(
    "SELECT t.*, su.name AS subjectName FROM topics t JOIN subjects su ON su.id = t.subjectId WHERE t.id = ?",
    [id],
  );
  if (!topic) notFound();
  const lesson = await db.one<LessonRow>("SELECT * FROM lessons WHERE topicId = ?", [id]);

  // Stored JSON is validated on save; fall back to empty if it was edited outside the admin.
  const parsed = lessonBlocks.safeParse(lesson?.blocks ?? []);
  const blocks: LessonBlock[] = parsed.success ? parsed.data : [];

  return (
    <>
      <PageHeader
        back={{ href: `/admin/topics/${id}`, label: topic.name }}
        eyebrow={`${topic.subjectName} · Lesson`}
        title={topic.name}
        description="Blocks appear in the app top to bottom. Use text for concepts, callouts for traps, formula, example and table blocks for the rest."
        actions={
          lesson && (
            <ActionButton action={deleteLesson} fields={{ topicId: id }} variant="danger" small={false} confirm={`Delete the lesson for "${topic.name}"?`}>
              Delete lesson
            </ActionButton>
          )
        }
      />
      {!parsed.success && (
        <p className="mb-4 rounded-xl bg-bad-bg px-3 py-2 text-sm font-semibold text-bad-ink">
          The stored lesson is not in a valid format, so the editor starts empty. Saving will replace it.
        </p>
      )}
      <LessonEditor topicId={id} topicName={topic.name} subjectName={topic.subjectName} initial={blocks} />
    </>
  );
}
