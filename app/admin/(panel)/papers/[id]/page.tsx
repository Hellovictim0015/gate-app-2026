import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Branch, Paper as PaperRow, Question } from "@/lib/db-types";
import { paperLabel } from "@/lib/shifts";
import { deletePaper, togglePaperPublish } from "@/lib/admin/actions/catalog";
import { deleteQuestion } from "@/lib/admin/actions/questions";
import { PageShell } from "@/components/admin/page-shell";
import { ActionButton } from "@/components/admin/forms";
import { Badge, Card, Empty, LinkButton, PageHeader, PublishedBadge, Table, cx } from "@/components/admin/ui";
import { PaperForm } from "../paper-form";

export const metadata: Metadata = { title: "Paper" };

export default function PaperPage({ params }: PageProps<"/admin/papers/[id]">) {
  return (
    <PageShell>
      <Paper params={params} />
    </PageShell>
  );
}

async function Paper({ params }: { params: PageProps<"/admin/papers/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  const paper = await db.one<PaperRow & { branchCode: string; branchName: string; attemptCount: number }>(
    `SELECT p.*, b.code AS branchCode, b.name AS branchName,
            (SELECT COUNT(*) FROM attempts a WHERE a.paperId = p.id) AS attemptCount
       FROM papers p JOIN branches b ON b.id = p.branchId WHERE p.id = ?`,
    [id],
  );
  if (!paper) notFound();
  const [questions, branches] = await Promise.all([
    db.query<Question & { topicName: string | null }>(
      "SELECT q.*, t.name AS topicName FROM questions q LEFT JOIN topics t ON t.id = q.topicId WHERE q.paperId = ? ORDER BY q.number",
      [id],
    ),
    db.query<Branch>("SELECT * FROM branches ORDER BY `order`, code"),
  ]);

  const byNumber = new Map(questions.map((q) => [q.number, q]));
  const marks = questions.reduce((s, q) => s + q.marks, 0);
  // PDF imports have no answer key yet; such a paper can't be published until every answer is filled in.
  const hasAnswer = (q: Question) => (q.type === "NAT" ? q.natMin !== null : q.correctOptions.length > 0);
  const unanswered = questions.filter((q) => !hasAnswer(q)).length;
  const label = paperLabel(paper.branchCode, paper.year, paper.shift);

  return (
    <>
      <PageHeader
        back={{ href: `/admin/papers?branch=${paper.branchCode}`, label: `${paper.branchCode} papers` }}
        eyebrow={paper.branchName}
        title={<span className="font-mono">{label}</span>}
        description={
          <>
            {questions.length}/{paper.totalQuestions} questions · {marks}/{paper.totalMarks} marks · {paper.attemptCount} attempts
            {unanswered > 0 && <span className="font-semibold text-warn-ink"> · {unanswered} without answer</span>}
          </>
        }
        actions={
          <>
            <PublishedBadge published={paper.isPublished} />
            {!paper.isPublished && unanswered > 0 ? (
              <Badge tone="warn">Add {unanswered} answers to publish</Badge>
            ) : (
              <ActionButton action={togglePaperPublish} fields={{ id: paper.id }} variant={paper.isPublished ? "secondary" : "primary"} small={false}>
                {paper.isPublished ? "Unpublish" : "Publish"}
              </ActionButton>
            )}
            <LinkButton href={`/admin/import?paper=${paper.id}`}>Import CSV/JSON</LinkButton>
          </>
        }
      />

      <Card title="Question palette" className="mb-6" actions={<Legend />}>
        <div className="grid grid-cols-8 gap-2 sm:grid-cols-13">
          {Array.from({ length: paper.totalQuestions }, (_, i) => i + 1).map((n) => {
            const q = byNumber.get(n);
            return (
              <Link
                key={n}
                href={`/admin/papers/${paper.id}/questions/${n}`}
                title={q ? `${q.section} · ${q.type} · ${q.marks} mark${q.marks > 1 ? "s" : ""}` : "Empty"}
                className={cx(
                  "flex h-11 items-center justify-center rounded-[10px] font-mono text-[13px] font-semibold",
                  !q && "border border-dashed border-line-2 bg-surface text-muted hover:border-accent hover:text-accent-ink",
                  q?.section === "GA" && "bg-yellow text-yellow-ink hover:brightness-95",
                  q?.section === "CORE" && "bg-accent text-white hover:bg-accent-hover",
                )}
              >
                {n}
              </Link>
            );
          })}
        </div>
      </Card>

      <Card title="Paper settings" className="mb-6">
        <PaperForm branches={branches.map((b) => ({ id: b.id, code: b.code, name: b.name }))} defaults={paper} />
      </Card>

      <h2 className="mb-3 text-sm font-extrabold">Questions</h2>
      {questions.length === 0 ? (
        <Empty>
          No questions yet. Click a number above, or{" "}
          <Link href={`/admin/import?paper=${paper.id}`} className="font-bold text-accent-ink underline">
            import a file
          </Link>
          .
        </Empty>
      ) : (
        <Table>
          <thead>
            <tr>
              <th className="w-14">#</th>
              <th>Question</th>
              <th>Type</th>
              <th>Answer</th>
              <th>Topic</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {questions.map((q) => (
              <tr key={q.id} className="align-top">
                <td className="font-mono font-bold">{q.number}</td>
                <td className="max-w-md">
                  <Link href={`/admin/papers/${paper.id}/questions/${q.number}`} className="line-clamp-2 hover:text-accent-ink">
                    {q.text}
                  </Link>
                  {q.imageUrl && <span className="text-xs text-muted">· has image</span>}
                  {q.optionImages?.some(Boolean) && <span className="ml-1 text-xs text-muted">· figure options</span>}
                  {!hasAnswer(q) && <span className="ml-1 text-xs font-semibold text-bad-ink">· no answer</span>}
                  {!q.solution && <span className="ml-1 text-xs font-semibold text-warn-ink">· no solution</span>}
                </td>
                <td className="whitespace-nowrap">
                  <div className="flex gap-1">
                    <Badge tone={q.section === "GA" ? "yellow" : "accent"}>{q.section}</Badge>
                    <Badge>{q.type}</Badge>
                    <Badge mono>{q.marks}M</Badge>
                  </div>
                </td>
                <td className="whitespace-nowrap font-mono text-xs">
                  {q.type === "NAT" ? (q.natMin === q.natMax ? q.natMin : `${q.natMin} – ${q.natMax}`) : q.correctOptions.join(", ")}
                </td>
                <td className="text-xs text-muted">{q.topicName ?? "—"}</td>
                <td>
                  <div className="flex justify-end gap-2">
                    <LinkButton href={`/admin/papers/${paper.id}/questions/${q.number}`} className="h-8 px-3 text-xs">
                      Edit
                    </LinkButton>
                    <ActionButton action={deleteQuestion} fields={{ id: q.id }} variant="danger" confirm={`Delete question ${q.number}?`}>
                      Delete
                    </ActionButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      <div className="mt-10 rounded-2xl border border-bad/30 bg-bad-bg/40 p-5">
        <h2 className="text-sm font-extrabold text-bad-ink">Delete paper</h2>
        <p className="mt-1 text-sm text-muted">Removes the paper, its questions, and every user attempt on it. This cannot be undone.</p>
        <div className="mt-3">
          <ActionButton
            action={deletePaper}
            fields={{ id: paper.id }}
            variant="danger"
            small={false}
            confirm={`Delete ${label} with ${questions.length} questions and ${paper.attemptCount} attempts?`}
          >
            Delete {label}
          </ActionButton>
        </div>
      </div>
    </>
  );
}

function Legend() {
  return (
    <div className="flex flex-wrap gap-3 text-xs text-muted">
      <span className="flex items-center gap-1.5">
        <span className="size-3 rounded bg-yellow" /> GA
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-3 rounded bg-accent" /> Core
      </span>
      <span className="flex items-center gap-1.5">
        <span className="size-3 rounded border border-dashed border-line-2" /> Empty
      </span>
    </div>
  );
}
