import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { deleteTopic, toggleTopicPublish } from "@/lib/admin/actions/courses";
import { deletePracticeMcq } from "@/lib/admin/actions/questions";
import { PageShell } from "@/components/admin/page-shell";
import { ActionButton } from "@/components/admin/forms";
import { Badge, Card, Empty, LinkButton, PageHeader, PublishedBadge, Table, cx, fmtDate } from "@/components/admin/ui";
import { NodeForm } from "../../courses/[id]/tree-forms";

export const metadata: Metadata = { title: "Topic" };

const PRACTICE_TARGET = 100;
const PAGE_SIZE = 50;
const LEVELS = ["EASY", "MEDIUM", "HARD"] as const;

export default function TopicPage({ params, searchParams }: PageProps<"/admin/topics/[id]">) {
  return (
    <PageShell>
      <Topic params={params} searchParams={searchParams} />
    </PageShell>
  );
}

async function Topic({ params, searchParams }: Pick<PageProps<"/admin/topics/[id]">, "params" | "searchParams">) {
  await requireAdmin();
  const { id } = await params;
  const sp = await searchParams;
  const level = LEVELS.find((l) => l === sp.difficulty);
  const page = Math.max(1, Number(sp.page) || 1);

  const topic = await db.topic.findUnique({
    where: { id },
    include: {
      lesson: true,
      subject: { include: { section: { include: { course: { include: { branch: true } } } } } },
    },
  });
  if (!topic) notFound();
  const course = topic.subject.section.course;

  const where = { topicId: id, ...(level && { difficulty: level }) };
  const [mcqs, filtered, counts, pyqs] = await Promise.all([
    db.practiceMcq.findMany({ where, orderBy: [{ order: "asc" }, { createdAt: "asc" }], skip: (page - 1) * PAGE_SIZE, take: PAGE_SIZE }),
    db.practiceMcq.count({ where }),
    db.practiceMcq.groupBy({ by: ["difficulty"], where: { topicId: id }, _count: true }),
    db.question.findMany({
      where: { topicId: id },
      include: { paper: { include: { branch: true } } },
      orderBy: [{ paper: { year: "desc" } }, { number: "asc" }],
      take: 30,
    }),
  ]);
  const count = (l: (typeof LEVELS)[number]) => counts.find((c) => c.difficulty === l)?._count ?? 0;
  const total = LEVELS.reduce((s, l) => s + count(l), 0);
  const pages = Math.max(1, Math.ceil(filtered / PAGE_SIZE));
  const blocks = Array.isArray(topic.lesson?.blocks) ? topic.lesson.blocks.length : 0;
  const href = (q: Record<string, string | number | undefined>) => {
    const u = new URLSearchParams();
    for (const [k, v] of Object.entries(q)) if (v !== undefined) u.set(k, String(v));
    const s = u.toString();
    return `/admin/topics/${id}${s ? `?${s}` : ""}`;
  };

  return (
    <>
      <PageHeader
        back={{ href: `/admin/courses/${course.id}`, label: `${course.branch.code} ${course.examYear} course` }}
        eyebrow={`${topic.subject.name}${topic.group ? ` · ${topic.group}` : ""}`}
        title={topic.name}
        actions={
          <>
            <PublishedBadge published={topic.isPublished} />
            <ActionButton action={toggleTopicPublish} fields={{ id: topic.id }} variant={topic.isPublished ? "secondary" : "primary"} small={false}>
              {topic.isPublished ? "Unpublish" : "Publish"}
            </ActionButton>
          </>
        }
      />
      {!course.isPublished && (
        <p className="-mt-3 mb-6 rounded-xl bg-warn-bg px-3 py-2 text-sm font-semibold text-warn-ink">
          The course is a draft, so this topic is hidden in the app even when published.
        </p>
      )}

      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <Card title="Lesson" actions={<LinkButton href={`/admin/topics/${id}/lesson`} variant="primary" className="h-8 px-3 text-xs">{topic.lesson ? "Edit lesson" : "Write lesson"}</LinkButton>}>
          {topic.lesson ? (
            <p className="text-sm text-muted">
              <span className="font-mono font-bold text-ink">{blocks}</span> blocks · updated {fmtDate(topic.lesson.updatedAt)}
            </p>
          ) : (
            <p className="text-sm text-muted">No lesson yet. The app hides the Learn tab until one is written.</p>
          )}
        </Card>
        <Card title="Practice MCQs">
          <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
            <div>
              <p className="font-mono text-3xl font-bold">
                {total}
                <span className="text-base text-muted">/{PRACTICE_TARGET}</span>
              </p>
              <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-bg">
                <div className={cx("h-full rounded-full", total >= PRACTICE_TARGET ? "bg-ok" : "bg-accent")} style={{ width: `${Math.min(100, total)}%` }} />
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <Badge mono>Easy {count("EASY")}/40</Badge>
              <Badge mono>Medium {count("MEDIUM")}/40</Badge>
              <Badge mono>Hard {count("HARD")}/20</Badge>
            </div>
          </div>
        </Card>
      </div>

      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <nav aria-label="Filter by difficulty" className="flex flex-wrap gap-2">
          {[undefined, ...LEVELS].map((l) => (
            <Link
              key={l ?? "all"}
              href={href({ difficulty: l })}
              className={cx(
                "h-9 rounded-full px-4 text-[13px] font-bold leading-9",
                level === l ? "bg-ink text-white" : "border border-line bg-surface text-ink-2",
              )}
            >
              {l ? l[0] + l.slice(1).toLowerCase() : "All"} · {l ? count(l) : total}
            </Link>
          ))}
        </nav>
        <div className="flex gap-2">
          <LinkButton href={`/admin/import?topic=${id}`}>Import MCQs</LinkButton>
          <LinkButton href={`/admin/topics/${id}/practice/new`} variant="primary">
            + Add MCQ
          </LinkButton>
        </div>
      </div>

      {mcqs.length === 0 ? (
        <Empty>No practice MCQs{level && ` at ${level.toLowerCase()} level`} yet.</Empty>
      ) : (
        <Table>
          <thead>
            <tr>
              <th className="w-14">#</th>
              <th>Question</th>
              <th>Level</th>
              <th>Answer</th>
              <th>Tag</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {mcqs.map((m) => (
              <tr key={m.id} className="align-top">
                <td className="font-mono text-muted">{m.order}</td>
                <td className="max-w-md">
                  <Link href={`/admin/practice/${m.id}`} className="line-clamp-2 hover:text-accent-ink">
                    {m.text}
                  </Link>
                </td>
                <td>
                  <Badge tone={m.difficulty === "EASY" ? "ok" : m.difficulty === "MEDIUM" ? "accent" : "warn"}>{m.difficulty}</Badge>
                </td>
                <td className="font-mono font-bold">{m.correctOption}</td>
                <td className="text-xs text-muted">{m.tag ?? "—"}</td>
                <td>
                  <div className="flex justify-end gap-2">
                    <LinkButton href={`/admin/practice/${m.id}`} className="h-8 px-3 text-xs">
                      Edit
                    </LinkButton>
                    <ActionButton action={deletePracticeMcq} fields={{ id: m.id }} variant="danger" confirm="Delete this MCQ?">
                      Delete
                    </ActionButton>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
      {pages > 1 && (
        <nav aria-label="Pages" className="mt-3 flex flex-wrap gap-1.5">
          {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={href({ difficulty: level, page: p })}
              aria-current={p === page ? "page" : undefined}
              className={cx("h-8 min-w-8 rounded-lg px-2 text-center font-mono text-xs font-bold leading-8", p === page ? "bg-accent-soft text-accent-ink" : "border border-line bg-surface")}
            >
              {p}
            </Link>
          ))}
        </nav>
      )}

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card title={`Linked PYQs (${pyqs.length}${pyqs.length === 30 ? "+" : ""})`}>
          {pyqs.length === 0 ? (
            <p className="text-sm text-muted">Link questions to this topic from the question editor.</p>
          ) : (
            <ul className="divide-y divide-line">
              {pyqs.map((q) => (
                <li key={q.id} className="flex gap-3 py-2 text-sm">
                  <Link href={`/admin/papers/${q.paperId}/questions/${q.number}`} className="shrink-0 font-mono font-bold hover:text-accent-ink">
                    {q.paper.branch.code} {q.paper.year} Q{q.number}
                  </Link>
                  <span className="line-clamp-1 text-muted">{q.text}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Topic settings">
          <NodeForm kind="topic" defaults={topic} submitLabel="Save" />
          <div className="mt-6 border-t border-line pt-5">
            <ActionButton
              action={deleteTopic}
              fields={{ id: topic.id }}
              variant="danger"
              confirm={`Delete "${topic.name}" with its lesson and ${total} MCQs? Linked PYQs are kept but unlinked.`}
            >
              Delete topic
            </ActionButton>
          </div>
        </Card>
      </div>
    </>
  );
}
