import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { deleteUser } from "@/lib/admin/actions/users";
import { ActionButton } from "@/components/admin/forms";
import type { User } from "@/lib/db-types";
import { PageShell } from "@/components/admin/page-shell";
import { Badge, Empty, PageHeader, Table, btn, cx, fmtDate, inputCls } from "@/components/admin/ui";

export const metadata: Metadata = { title: "App users" };

const PAGE_SIZE = 50;

export default function UsersPage({ searchParams }: PageProps<"/admin/users">) {
  return (
    <PageShell>
      <Users searchParams={searchParams} />
    </PageShell>
  );
}

async function Users({ searchParams }: { searchParams: PageProps<"/admin/users">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim() : "";
  const page = Math.max(1, Number(sp.page) || 1);

  // The column collation is case-insensitive, so LIKE matches names regardless of case.
  const like = (s: string) => `%${s.replace(/[\\%_]/g, "\\$&")}%`;
  const where = q ? "WHERE u.phone LIKE ? OR u.name LIKE ?" : "";
  const whereArgs = q ? [like(q.replace(/\s/g, "")), like(q)] : [];
  const [users, totalRow] = await Promise.all([
    db.query<User & { branchCode: string | null; paperAttempts: number; bookmarkCount: number }>(
      `SELECT u.*, b.code AS branchCode,
              (SELECT COUNT(*) FROM attempts a WHERE a.userId = u.id AND a.kind = 'PAPER') AS paperAttempts,
              (SELECT COUNT(*) FROM bookmarks k WHERE k.userId = u.id) AS bookmarkCount
         FROM users u LEFT JOIN branches b ON b.id = u.selectedBranchId
        ${where}
        ORDER BY u.createdAt DESC
        LIMIT ? OFFSET ?`,
      [...whereArgs, PAGE_SIZE, (page - 1) * PAGE_SIZE],
    ),
    db.one<{ n: number }>(`SELECT COUNT(*) AS n FROM users u ${where}`, whereArgs),
  ]);
  const total = totalRow?.n ?? 0;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pageHref = (p: number) => `/admin/users?${new URLSearchParams({ ...(q && { q }), page: String(p) })}`;

  return (
    <>
      <PageHeader eyebrow="Tools" title="App users" description={`${total.toLocaleString("en-IN")} users signed in with OTP.`} />

      <form className="mb-5 flex max-w-md gap-2" role="search">
        <input name="q" defaultValue={q} placeholder="Search phone or name" aria-label="Search users" className={inputCls} />
        <button className={btn.secondary}>Search</button>
      </form>

      {users.length === 0 ? (
        <Empty>{q ? `No users match “${q}”.` : "No users yet."}</Empty>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>Phone</th>
              <th>Name</th>
              <th>Branch</th>
              <th>Joined</th>
              <th className="text-right">Paper attempts</th>
              <th className="text-right">Saved</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>
                  <Link href={`/admin/users/${u.id}`} className="font-mono font-semibold hover:text-accent-ink">
                    {u.phone}
                  </Link>
                </td>
                <td>{u.name ?? <span className="text-muted">—</span>}</td>
                <td>{u.branchCode ? <Badge tone="accent" mono>{u.branchCode}</Badge> : <span className="text-muted">—</span>}</td>
                <td className="text-xs text-muted">{fmtDate(u.createdAt)}</td>
                <td className="text-right font-mono">{u.paperAttempts}</td>
                <td className="text-right font-mono">{u.bookmarkCount}</td>
                <td>
                  <div className="flex justify-end">
                    <ActionButton
                      action={deleteUser}
                      fields={{ id: u.id }}
                      variant="danger"
                      confirm={`Delete ${u.phone} with their attempts and bookmarks? They can sign up again with OTP.`}
                    >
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
        <nav aria-label="Pages" className="mt-4 flex items-center gap-2 text-sm">
          {page > 1 && (
            <Link href={pageHref(page - 1)} className={cx(btn.secondary, btn.small)}>
              ← Newer
            </Link>
          )}
          <span className="font-mono text-muted">
            {page} / {pages}
          </span>
          {page < pages && (
            <Link href={pageHref(page + 1)} className={cx(btn.secondary, btn.small)}>
              Older →
            </Link>
          )}
        </nav>
      )}
    </>
  );
}
