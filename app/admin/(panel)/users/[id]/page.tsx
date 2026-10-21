import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { deleteUser } from "@/lib/admin/actions/users";
import { ActionButton } from "@/components/admin/forms";
import type { Attempt, User as UserRow } from "@/lib/db-types";
import { PageShell } from "@/components/admin/page-shell";
import { Badge, Card, Empty, PageHeader, Stat, Table, fmtDate, fmtDuration } from "@/components/admin/ui";

export const metadata: Metadata = { title: "User" };

export default function UserPage({ params }: PageProps<"/admin/users/[id]">) {
  return (
    <PageShell>
      <User params={params} />
    </PageShell>
  );
}

async function User({ params }: { params: PageProps<"/admin/users/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  const user = await db.one<UserRow & { branchName: string | null; bookmarkCount: number }>(
    `SELECT u.*, b.name AS branchName, (SELECT COUNT(*) FROM bookmarks k WHERE k.userId = u.id) AS bookmarkCount
       FROM users u LEFT JOIN branches b ON b.id = u.selectedBranchId WHERE u.id = ?`,
    [id],
  );
  if (!user) notFound();
  const attempts = await db.query<
    Attempt & { paperYear: number | null; branchCode: string | null; topicName: string | null; subjectName: string | null }
  >(
    `SELECT a.*, p.year AS paperYear, b.code AS branchCode, t.name AS topicName, su.name AS subjectName
       FROM attempts a
       LEFT JOIN papers p ON p.id = a.paperId
       LEFT JOIN branches b ON b.id = p.branchId
       LEFT JOIN topics t ON t.id = a.topicId
       LEFT JOIN subjects su ON su.id = t.subjectId
      WHERE a.userId = ?
      ORDER BY a.startedAt DESC`,
    [id],
  );

  const papers = attempts.filter((a) => a.kind === "PAPER");
  const practice = attempts.filter((a) => a.kind === "PRACTICE");
  const answered = practice.reduce((s, a) => s + a.correctCount + a.wrongCount, 0);
  const correct = practice.reduce((s, a) => s + a.correctCount, 0);

  return (
    <>
      <PageHeader
        back={{ href: "/admin/users", label: "App users" }}
        eyebrow={user.branchName ?? "No branch chosen"}
        title={<span className="font-mono">{user.phone}</span>}
        description={`${user.name ?? "No name"} · joined ${fmtDate(user.createdAt)}`}
        actions={
          <ActionButton
            action={deleteUser}
            fields={{ id: user.id }}
            variant="danger"
            small={false}
            confirm={`Delete ${user.phone} with their attempts and bookmarks? They can sign up again with OTP.`}
          >
            Delete user
          </ActionButton>
        }
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Paper attempts" value={papers.length} />
        <Stat label="Practice topics" value={practice.length} />
        <Stat label="Practice accuracy" value={answered ? `${Math.round((correct / answered) * 100)}%` : "—"} sub={`${correct}/${answered} correct`} />
        <Stat label="Bookmarks" value={user.bookmarkCount} />
      </div>

      <Card title="Paper attempts" className="mb-6">
        {papers.length === 0 ? (
          <Empty>No paper attempts.</Empty>
        ) : (
          <Table>
            <thead>
              <tr>
                <th>Paper</th>
                <th>Submitted</th>
                <th className="text-right">Score</th>
                <th className="text-right">Correct / wrong / skipped</th>
                <th className="text-right">Time</th>
              </tr>
            </thead>
            <tbody>
              {papers.map((a) => (
                <tr key={a.id}>
                  <td>
                    {a.paperId ? (
                      <Link href={`/admin/papers/${a.paperId}`} className="font-mono font-bold hover:text-accent-ink">
                        {a.branchCode} {a.paperYear}
                      </Link>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="text-xs text-muted">{fmtDate(a.submittedAt)}</td>
                  <td className="text-right font-mono font-bold">
                    {a.score}/{a.maxScore}
                  </td>
                  <td className="text-right font-mono text-xs">
                    <span className="text-ok-ink">{a.correctCount}</span> / <span className="text-bad-ink">{a.wrongCount}</span> / {a.skippedCount}
                  </td>
                  <td className="text-right font-mono text-xs">{fmtDuration(a.timeTakenSec)}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>

      <Card title="Topic practice">
        {practice.length === 0 ? (
          <Empty>No practice yet.</Empty>
        ) : (
          <Table>
            <thead>
              <tr>
                <th>Topic</th>
                <th>Started</th>
                <th className="text-right">Answered</th>
                <th className="text-right">Accuracy</th>
              </tr>
            </thead>
            <tbody>
              {practice.map((a) => {
                const n = a.correctCount + a.wrongCount;
                return (
                  <tr key={a.id}>
                    <td>
                      {a.topicId ? (
                        <Link href={`/admin/topics/${a.topicId}`} className="hover:text-accent-ink">
                          <span className="font-semibold">{a.topicName}</span>
                          <span className="ml-2 text-xs text-muted">{a.subjectName}</span>
                        </Link>
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="text-xs text-muted">{fmtDate(a.startedAt)}</td>
                    <td className="text-right font-mono">{n}</td>
                    <td className="text-right">
                      <Badge tone={n === 0 ? "neutral" : a.correctCount / n >= 0.7 ? "ok" : a.correctCount / n >= 0.4 ? "warn" : "bad"} mono>
                        {n ? `${Math.round((a.correctCount / n) * 100)}%` : "—"}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
        )}
      </Card>
    </>
  );
}
