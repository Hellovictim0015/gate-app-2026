import type { Metadata } from "next";
import Link from "next/link";
import { connection } from "next/server";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { SHIFT_NAMES, type PaperShift } from "@/lib/shifts";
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

  // One round trip for every headline number.
  const counts = (await db.one<Record<string, number>>(
    `SELECT
       (SELECT COUNT(*) FROM branches) AS branches,
       (SELECT COUNT(*) FROM branches WHERE isActive = 1) AS activeBranches,
       (SELECT COUNT(*) FROM papers) AS papers,
       (SELECT COUNT(*) FROM papers WHERE isPublished = 1) AS publishedPapers,
       (SELECT COUNT(*) FROM questions) AS questions,
       (SELECT COUNT(*) FROM courses) AS courses,
       (SELECT COUNT(*) FROM topics) AS topics,
       (SELECT COUNT(*) FROM topics WHERE isPublished = 1) AS publishedTopics,
       (SELECT COUNT(*) FROM lessons) AS lessons,
       (SELECT COUNT(*) FROM practice_mcqs) AS mcqs,
       (SELECT COUNT(*) FROM users) AS users,
       (SELECT COUNT(*) FROM users WHERE createdAt >= ?) AS newUsers,
       (SELECT COUNT(*) FROM attempts WHERE kind = 'PAPER' AND status = 'SUBMITTED') AS attempts,
       (SELECT COUNT(*) FROM attempts WHERE kind = 'PAPER' AND status = 'SUBMITTED' AND submittedAt >= ?) AS weekAttempts`,
    [weekAgo, weekAgo],
  ))!;
  const {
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
  } = counts;

  // Published topics that still need content: no lesson or fewer than 100 practice MCQs.
  const todo = await db.query<{
    id: string;
    name: string;
    subjectName: string;
    examYear: number;
    branchCode: string;
    hasLesson: number;
    mcqCount: number;
  }>(
    `SELECT * FROM (
       SELECT t.id, t.name, s.name AS subjectName, c.examYear, b.code AS branchCode,
              EXISTS (SELECT 1 FROM lessons l WHERE l.topicId = t.id) AS hasLesson,
              (SELECT COUNT(*) FROM practice_mcqs m WHERE m.topicId = t.id) AS mcqCount,
              t.subjectId, t.\`order\`
         FROM topics t
         JOIN subjects s ON s.id = t.subjectId
         JOIN course_sections cs ON cs.id = s.sectionId
         JOIN courses c ON c.id = cs.courseId
         JOIN branches b ON b.id = c.branchId
        WHERE t.isPublished = 1) x
      WHERE x.hasLesson = 0 OR x.mcqCount < ?
      ORDER BY x.subjectId, x.\`order\`
      LIMIT 12`,
    [PRACTICE_TARGET],
  );

  const partial = await db.query<{
    id: string;
    year: number;
    shift: PaperShift;
    totalQuestions: number;
    branchCode: string;
    questionCount: number;
  }>(
    `SELECT * FROM (
       SELECT p.id, p.year, p.shift, p.totalQuestions, b.code AS branchCode,
              (SELECT COUNT(*) FROM questions q WHERE q.paperId = p.id) AS questionCount
         FROM papers p JOIN branches b ON b.id = p.branchId
        WHERE p.isPublished = 1) x
      WHERE x.questionCount < x.totalQuestions
      ORDER BY x.year DESC
      LIMIT 8`,
  );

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
                      {t.branchCode} {t.examYear} · {t.subjectName}
                    </p>
                  </Link>
                  <div className="flex shrink-0 gap-1.5">
                    {!t.hasLesson && <Badge tone="warn">No lesson</Badge>}
                    <Badge tone={t.mcqCount >= PRACTICE_TARGET ? "ok" : "neutral"} mono>
                      {t.mcqCount}/{PRACTICE_TARGET}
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
                        {p.branchCode} {p.year}
                        {p.shift !== "FULL" && ` · ${SHIFT_NAMES[p.shift]}`}
                      </Link>
                    </td>
                    <td className="text-right font-mono">
                      {p.questionCount}/{p.totalQuestions}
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
