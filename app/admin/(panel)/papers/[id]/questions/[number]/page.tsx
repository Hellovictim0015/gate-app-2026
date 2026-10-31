import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Paper, Question as QuestionRow, Topic } from "@/lib/db-types";
import { paperLabel as labelOf } from "@/lib/shifts";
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
  const paper = await db.one<Paper & { branchCode: string; branchName: string }>(
    "SELECT p.*, b.code AS branchCode, b.name AS branchName FROM papers p JOIN branches b ON b.id = p.branchId WHERE p.id = ?",
    [id],
  );
  if (!paper || !Number.isInteger(n) || n < 1 || n > paper.totalQuestions) notFound();

  const [question, topics] = await Promise.all([
    db.one<QuestionRow>("SELECT * FROM questions WHERE paperId = ? AND number = ?", [id, n]),
    // Topics from this branch's courses, for linking the PYQ to a topic.
    db.query<Topic & { examYear: number; subjectName: string }>(
      `SELECT t.*, c.examYear, su.name AS subjectName
         FROM topics t
         JOIN subjects su ON su.id = t.subjectId
         JOIN course_sections s ON s.id = su.sectionId
         JOIN courses c ON c.id = s.courseId
        WHERE c.branchId = ?
        ORDER BY c.examYear DESC, s.\`order\`, su.\`order\`, t.\`order\``,
      [paper.branchId],
    ),
  ]);

  const base = `/admin/papers/${paper.id}/questions`;
  const paperLabel = labelOf(paper.branchCode, paper.year, paper.shift);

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
        branchName={paper.branchName}
        paperLabel={paperLabel}
        nextHref={n < paper.totalQuestions ? `${base}/${n + 1}` : null}
        topics={topics.map((t) => ({
          id: t.id,
          label: `${t.examYear} · ${t.subjectName} › ${t.name}`,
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
                optionImages: question.optionImages,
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
