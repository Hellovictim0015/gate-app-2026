import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Branch, Paper } from "@/lib/db-types";
import { paperLabel, SHIFT_NAMES } from "@/lib/shifts";
import { deletePaper, togglePaperPublish } from "@/lib/admin/actions/catalog";
import { PageShell } from "@/components/admin/page-shell";
import { ActionButton } from "@/components/admin/forms";
import { Badge, Card, Empty, LinkButton, PageHeader, PublishedBadge, Table, cx } from "@/components/admin/ui";
import { PaperForm } from "./paper-form";

export const metadata: Metadata = { title: "Papers" };

const thisYear = () => new Date().getFullYear();

export default function PapersPage({ searchParams }: PageProps<"/admin/papers">) {
  return (
    <PageShell>
      <Papers searchParams={searchParams} />
    </PageShell>
  );
}

async function Papers({ searchParams }: { searchParams: PageProps<"/admin/papers">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const code = typeof sp.branch === "string" ? sp.branch.toUpperCase() : undefined;

  const branches = await db.query<Branch>("SELECT * FROM branches ORDER BY `order`, code");
  const current = branches.find((b) => b.code === code);
  const papers = await db.query<Paper & { branchCode: string; branchName: string; questionCount: number; attemptCount: number }>(
    `SELECT p.*, b.code AS branchCode, b.name AS branchName,
            (SELECT COUNT(*) FROM questions q WHERE q.paperId = p.id) AS questionCount,
            (SELECT COUNT(*) FROM attempts a WHERE a.paperId = p.id) AS attemptCount
       FROM papers p JOIN branches b ON b.id = p.branchId
      ${current ? "WHERE p.branchId = ?" : ""}
      ORDER BY p.year DESC, b.\`order\`, p.shift
      LIMIT 300`,
    current ? [current.id] : [],
  );
  const latestYear = papers[0]?.year ?? thisYear();

  return (
    <>
      <PageHeader
        eyebrow="Previous-year papers"
        title={current ? `${current.name} papers` : "All papers"}
        description="Papers stay hidden from the app until published. Click a paper to edit its questions."
        actions={<LinkButton href="/admin/import">Import questions</LinkButton>}
      />

      <nav aria-label="Filter by branch" className="mb-5 flex flex-wrap gap-2">
        <FilterChip href="/admin/papers" on={!current}>
          All
        </FilterChip>
        {branches.map((b) => (
          <FilterChip key={b.id} href={`/admin/papers?branch=${b.code}`} on={current?.id === b.id} mono>
            {b.code}
          </FilterChip>
        ))}
      </nav>

      <Card title="Add a paper" className="mb-6">
        <PaperForm
          branches={branches.map((b) => ({ id: b.id, code: b.code, name: b.name }))}
          defaults={{ branchId: current?.id, year: current ? latestYear + 1 : undefined }}
        />
      </Card>

      {papers.length === 0 ? (
        <Empty>No papers yet{current && ` for ${current.code}`}.</Empty>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>Paper</th>
              <th>Status</th>
              <th>Questions</th>
              <th className="text-right">Attempts</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {papers.map((p) => {
              const pct = Math.min(100, Math.round((p.questionCount / p.totalQuestions) * 100));
              return (
                <tr key={p.id}>
                  <td>
                    <Link href={`/admin/papers/${p.id}`} className="flex items-center gap-2 hover:text-accent-ink">
                      <span className="font-mono text-base font-bold">
                        {p.branchCode} {p.year}
                      </span>
                      {p.shift !== "FULL" && <Badge tone="yellow">{SHIFT_NAMES[p.shift]}</Badge>}
                      <span className="hidden text-xs text-muted sm:inline">{p.branchName}</span>
                    </Link>
                  </td>
                  <td>
                    <PublishedBadge published={p.isPublished} />
                  </td>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-28 overflow-hidden rounded-full bg-bg">
                        <div className={cx("h-full rounded-full", pct === 100 ? "bg-ok" : "bg-accent")} style={{ width: `${pct}%` }} />
                      </div>
                      <span className="font-mono text-xs text-muted">
                        {p.questionCount}/{p.totalQuestions}
                      </span>
                    </div>
                  </td>
                  <td className="text-right font-mono">{p.attemptCount}</td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <LinkButton href={`/admin/papers/${p.id}`} className="h-8 px-3 text-xs">
                        Edit
                      </LinkButton>
                      <ActionButton action={togglePaperPublish} fields={{ id: p.id }} variant={p.isPublished ? "secondary" : "soft"}>
                        {p.isPublished ? "Unpublish" : "Publish"}
                      </ActionButton>
                      <ActionButton
                        action={deletePaper}
                        fields={{ id: p.id }}
                        variant="danger"
                        confirm={`Delete ${paperLabel(p.branchCode, p.year, p.shift)} with ${p.questionCount} questions and ${p.attemptCount} attempts? This cannot be undone.`}
                      >
                        Delete
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}
    </>
  );
}

function FilterChip({ href, on, mono, children }: { href: string; on: boolean; mono?: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      aria-current={on ? "page" : undefined}
      className={cx(
        "rounded-full px-3 py-1.5 text-xs font-bold",
        mono && "font-mono",
        on ? "bg-ink text-white" : "border border-line bg-surface text-ink-2 hover:border-line-2",
      )}
    >
      {children}
    </Link>
  );
}
