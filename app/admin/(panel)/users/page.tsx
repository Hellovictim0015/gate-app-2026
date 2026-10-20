import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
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

  const where = q
    ? { OR: [{ phone: { contains: q.replace(/\s/g, "") } }, { name: { contains: q, mode: "insensitive" as const } }] }
    : {};
  const [users, total] = await Promise.all([
    db.user.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: {
        selectedBranch: true,
        _count: { select: { attempts: { where: { kind: "PAPER" } }, bookmarks: true } },
      },
    }),
    db.user.count({ where }),
  ]);
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pageHref = (p: number) => `/admin/users?${new URLSearchParams({ ...(q && { q }), page: String(p) })}`;

  return (
    <>
      <PageHeader eyebrow="Tools" title="App users" description={`${total.toLocaleString("en-IN")} users signed in with OTP. Read-only.`} />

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
                <td>{u.selectedBranch ? <Badge tone="accent" mono>{u.selectedBranch.code}</Badge> : <span className="text-muted">—</span>}</td>
                <td className="text-xs text-muted">{fmtDate(u.createdAt)}</td>
                <td className="text-right font-mono">{u._count.attempts}</td>
                <td className="text-right font-mono">{u._count.bookmarks}</td>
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
