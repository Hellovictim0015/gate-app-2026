import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { PageShell } from "@/components/admin/page-shell";
import { Badge, Card, Empty, LinkButton, PageHeader, Stat, Table } from "@/components/admin/ui";

export const metadata: Metadata = { title: "Dashboard" };

const PRACTICE_TARGET = 100;

const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 3600 * 1000);

export default function DashboardPage() {
  return (
    <PageShell>
      <Dashboard />
    </PageShell>
  );
}

async function Dashboard() {
  await requireAdmin();
  await connection();
  const weekAgo = daysAgo(7);

  const [
    branches,
    activeBranches,
    papers,
    publishedPapers,
    questions,
    courses,
    topics,
    publishedTopics,
    lessons,
    mcqs,
    users,
    newUsers,
    attempts,
    weekAttempts,
  ] = await Promise.all([
    db.branch.count(),
    db.branch.count({ where: { isActive: true } }),
    db.paper.count(),
    db.paper.count({ where: { isPublished: true } }),
    db.question.count(),
    db.course.count(),
    db.topic.count(),
    db.topic.count({ where: { isPublished: true } }),
    db.lesson.count(),
    db.practiceMcq.count(),
    db.user.count(),
    db.user.count({ where: { createdAt: { gte: weekAgo } } }),
    db.attempt.count({ where: { kind: "PAPER", status: "SUBMITTED" } }),
    db.attempt.count({ where: { kind: "PAPER", status: "SUBMITTED", submittedAt: { gte: weekAgo } } }),
  ]);

  // Published topics that still need content: no lesson or fewer than 100 practice MCQs.
  const gaps = await db.topic.findMany({
    where: { isPublished: true },
    include: {
      lesson: { select: { id: true } },
      _count: { select: { practiceMcqs: true } },
      subject: { select: { name: true, section: { select: { course: { select: { examYear: true, branch: { select: { code: true } } } } } } } },
    },
    orderBy: [{ subjectId: "asc" }, { order: "asc" }],
  });
  const todo = gaps.filter((t) => !t.lesson || t._count.practiceMcqs < PRACTICE_TARGET).slice(0, 12);

  const incompletePapers = await db.paper.findMany({
    where: { isPublished: true },
    include: { branch: true, _count: { select: { questions: true } } },
    orderBy: [{ year: "desc" }],
  });
  const partial = incompletePapers.filter((p) => p._count.questions < p.totalQuestions).slice(0, 8);

  return (
    <>
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        actions={
          <>
            <LinkButton href="/admin/import" variant="secondary">Bulk import</LinkButton>
            <LinkButton href="/admin/papers" variant="primary">Papers</LinkButton>
          </>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Branches" value={activeBranches} sub={`${branches} total`} href="/admin/branches" />
        <Stat label="Papers" value={publishedPapers} sub={`published of ${papers}`} href="/admin/papers" />
        <Stat label="PYQ questions" value={questions.toLocaleString("en-IN")} href="/admin/papers" />
        <Stat label="Courses" value={courses} href="/admin/courses" />
        <Stat label="Topics" value={publishedTopics} sub={`published of ${topics} · ${lessons} lessons`} href="/admin/courses" />
        <Stat label="Practice MCQs" value={mcqs.toLocaleString("en-IN")} sub={`target ${PRACTICE_TARGET} per topic`} />
        <Stat label="App users" value={users.toLocaleString("en-IN")} sub={`+${newUsers} this week`} href="/admin/users" />
        <Stat label="Paper attempts" value={attempts.toLocaleString("en-IN")} sub={`${weekAttempts} this week`} />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <Card title="Topics that need content">
          {todo.length === 0 ? (
            <Empty>Every published topic has a lesson and {PRACTICE_TARGET} MCQs.</Empty>
          ) : (
            <ul className="divide-y divide-line">
              {todo.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-3 py-2.5">
                  <Link href={`/admin/topics/${t.id}`} className="min-w-0 hover:text-accent-ink">
                    <p className="truncate text-sm font-semibold">{t.name}</p>
                    <p className="truncate text-xs text-muted">
                      {t.subject.section.course.branch.code} {t.subject.section.course.examYear} · {t.subject.name}
                    </p>
                  </Link>
                  <div className="flex shrink-0 gap-1.5">
                    {!t.lesson && <Badge tone="warn">No lesson</Badge>}
                    <Badge tone={t._count.practiceMcqs >= PRACTICE_TARGET ? "ok" : "neutral"} mono>
                      {t._count.practiceMcqs}/{PRACTICE_TARGET}
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card title="Published papers with missing questions">
          {partial.length === 0 ? (
            <Empty>All published papers are complete.</Empty>
          ) : (
            <Table>
              <thead>
                <tr>
                  <th>Paper</th>
                  <th className="text-right">Questions</th>
                </tr>
              </thead>
              <tbody>
                {partial.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/admin/papers/${p.id}`} className="font-mono font-bold hover:text-accent-ink">
                        {p.branch.code} {p.year}
                        {p.session > 1 && ` · S${p.session}`}
                      </Link>
                    </td>
                    <td className="text-right font-mono">
                      {p._count.questions}/{p.totalQuestions}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card>
      </div>
    </>
  );
}
