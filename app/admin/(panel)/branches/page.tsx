import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Branch } from "@/lib/db-types";
import { deleteBranch, toggleBranch } from "@/lib/admin/actions/catalog";
import { PageShell } from "@/components/admin/page-shell";
import { ActionButton } from "@/components/admin/forms";
import { Badge, Card, LinkButton, PageHeader, Table } from "@/components/admin/ui";
import { BranchForm } from "./branch-form";

export const metadata: Metadata = { title: "Branches" };

export default function BranchesPage() {
  return (
    <PageShell>
      <Branches />
    </PageShell>
  );
}

async function Branches() {
  await requireAdmin();
  const branches = await db.query<Branch & { papers: number; courses: number; users: number }>(
    `SELECT b.*,
            (SELECT COUNT(*) FROM papers p WHERE p.branchId = b.id) AS papers,
            (SELECT COUNT(*) FROM courses c WHERE c.branchId = b.id) AS courses,
            (SELECT COUNT(*) FROM users u WHERE u.selectedBranchId = b.id) AS users
       FROM branches b ORDER BY b.\`order\`, b.code`,
  );
  const nextOrder = Math.max(0, ...branches.map((b) => b.order)) + 1;

  return (
    <>
      <PageHeader
        eyebrow="Previous-year papers"
        title="Branches"
        description="The GATE papers shown in the app, in this order. Inactive branches are hidden from the app."
      />

      <Card title="Add a branch" className="mb-6">
        <BranchForm defaults={{ order: nextOrder, isActive: true }} />
      </Card>

      <Table>
        <thead>
          <tr>
            <th className="w-16">Order</th>
            <th>Code</th>
            <th>Name</th>
            <th>Status</th>
            <th className="text-right">Papers</th>
            <th className="text-right">Users</th>
            <th className="text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {branches.map((b) => (
            <tr key={b.id} className="align-top">
              <td className="font-mono text-muted">{b.order}</td>
              <td>
                <Badge tone="accent" mono>
                  {b.code}
                </Badge>
              </td>
              <td>
                <details className="group">
                  <summary className="cursor-pointer list-none font-semibold hover:text-accent-ink">
                    {b.name} <span className="text-xs font-normal text-muted group-open:hidden">· edit</span>
                  </summary>
                  <div className="mt-3 rounded-xl border border-line bg-bg p-4">
                    <BranchForm defaults={b} />
                  </div>
                </details>
              </td>
              <td>{b.isActive ? <Badge tone="ok">Active</Badge> : <Badge>Hidden</Badge>}</td>
              <td className="text-right font-mono">{b.papers}</td>
              <td className="text-right font-mono">{b.users}</td>
              <td>
                <div className="flex justify-end gap-2">
                  <LinkButton href={`/admin/papers?branch=${b.code}`} className="h-8 px-3 text-xs">
                    Papers
                  </LinkButton>
                  <ActionButton action={toggleBranch} fields={{ id: b.id }}>
                    {b.isActive ? "Hide" : "Activate"}
                  </ActionButton>
                  <ActionButton
                    action={deleteBranch}
                    fields={{ id: b.id }}
                    variant="danger"
                    confirm={
                      b.papers + b.courses === 0
                        ? `Delete ${b.code}?`
                        : `Delete ${b.code} with its ${b.papers} papers and ${b.courses} courses (all questions, topics, lessons, MCQs and attempts)? This cannot be undone.`
                    }
                  >
                    Delete
                  </ActionButton>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </>
  );
}
