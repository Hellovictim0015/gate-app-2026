import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { PageShell } from "@/components/admin/page-shell";
import { LinkButton, PageHeader } from "@/components/admin/ui";
import { QuestionEditor } from "./question-editor";

export const metadata: Metadata = { title: "Question" };

export default function QuestionPage({ params }: PageProps<"/admin/papers/[id]/questions/[number]">) {
  return (
    <PageShell>
      <Question params={params} />
    </PageShell>
  );
}

async function Question({ params }: { params: PageProps<"/admin/papers/[id]/questions/[number]">["params"] }) {
  await requireAdmin();
  const { id, number } = await params;
  const n = Number(number);
  const paper = await db.paper.findUnique({ where: { id }, include: { branch: true } });
  if (!paper || !Number.isInteger(n) || n < 1 || n > paper.totalQuestions) notFound();

  const [question, topics] = await Promise.all([
    db.question.findUnique({ where: { paperId_number: { paperId: id, number: n } } }),
    // Topics from this branch's courses, for linking the PYQ to a topic.
    db.topic.findMany({
      where: { subject: { section: { course: { branchId: paper.branchId } } } },
      include: { subject: { include: { section: { include: { course: true } } } } },
      orderBy: [{ subject: { section: { course: { examYear: "desc" } } } }, { subject: { section: { order: "asc" } } }, { subject: { order: "asc" } }, { order: "asc" }],
    }),
  ]);

  const base = `/admin/papers/${paper.id}/questions`;
  const paperLabel = `${paper.branch.code} ${paper.year}${paper.session > 1 ? ` · Set ${paper.session}` : ""}`;

  return (
    <>
      <PageHeader
        back={{ href: `/admin/papers/${paper.id}`, label: paperLabel }}
        eyebrow={question ? "Edit question" : "New question"}
        title={
          <span>
            <span className="font-mono">Q.{n}</span> <span className="text-muted">of {paper.totalQuestions}</span>
          </span>
        }
        actions={
          <>
            {n > 1 && <LinkButton href={`${base}/${n - 1}`}>← Q.{n - 1}</LinkButton>}
            {n < paper.totalQuestions && <LinkButton href={`${base}/${n + 1}`}>Q.{n + 1} →</LinkButton>}
          </>
        }
      />
      <QuestionEditor
        key={question?.id ?? `new-${n}`}
        paperId={paper.id}
        totalQuestions={paper.totalQuestions}
        branchName={paper.branch.name}
        paperLabel={paperLabel}
        nextHref={n < paper.totalQuestions ? `${base}/${n + 1}` : null}
        topics={topics.map((t) => ({
          id: t.id,
          label: `${t.subject.section.course.examYear} · ${t.subject.name} › ${t.name}`,
        }))}
        initial={
          question
            ? {
                number: question.number,
                section: question.section,
                type: question.type,
                marks: question.marks as 1 | 2,
                negativeMarks: question.negativeMarks,
                text: question.text,
                imageUrl: question.imageUrl,
                options: question.options,
                correctOptions: question.correctOptions,
                natMin: question.natMin,
                natMax: question.natMax,
                solution: question.solution,
                topicId: question.topicId,
              }
            : null
        }
        number={n}
      />
    </>
  );
}
