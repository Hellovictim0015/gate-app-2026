import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { toggleCoursePublish } from "@/lib/admin/actions/courses";
import { PageShell } from "@/components/admin/page-shell";
import { ActionButton } from "@/components/admin/forms";
import { Badge, Card, Empty, LinkButton, PageHeader, PublishedBadge, Table } from "@/components/admin/ui";
import { CourseForm } from "./course-form";

export const metadata: Metadata = { title: "Courses" };

export default function CoursesPage() {
  return (
    <PageShell>
      <Courses />
    </PageShell>
  );
}

async function Courses() {
  await requireAdmin();
  const [courses, branches] = await Promise.all([
    db.course.findMany({
      orderBy: [{ examYear: "desc" }, { branch: { order: "asc" } }],
      include: {
        branch: true,
        sections: { select: { subjects: { select: { _count: { select: { topics: true } } } } } },
      },
    }),
    db.branch.findMany({ orderBy: [{ order: "asc" }, { code: "asc" }] }),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Prep courses"
        title="Courses"
        description="One course per branch and exam year: sections → subjects → topics. Each topic has a lesson and practice MCQs."
      />

      <Card title="Add a course" className="mb-6">
        <CourseForm branches={branches.map((b) => ({ id: b.id, code: b.code, name: b.name }))} defaults={{}} />
      </Card>

      {courses.length === 0 ? (
        <Empty>No courses yet.</Empty>
      ) : (
        <Table>
          <thead>
            <tr>
              <th>Course</th>
              <th>Status</th>
              <th className="text-right">Sections</th>
              <th className="text-right">Subjects</th>
              <th className="text-right">Topics</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => {
              const subjects = c.sections.flatMap((s) => s.subjects);
              const topics = subjects.reduce((n, s) => n + s._count.topics, 0);
              return (
                <tr key={c.id}>
                  <td>
                    <Link href={`/admin/courses/${c.id}`} className="flex items-center gap-2 hover:text-accent-ink">
                      <Badge tone="accent" mono>
                        {c.branch.code} {c.examYear}
                      </Badge>
                      <span className="font-semibold">{c.title}</span>
                    </Link>
                  </td>
                  <td>
                    <PublishedBadge published={c.isPublished} />
                  </td>
                  <td className="text-right font-mono">{c.sections.length}</td>
                  <td className="text-right font-mono">{subjects.length}</td>
                  <td className="text-right font-mono">{topics}</td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <LinkButton href={`/admin/courses/${c.id}`} className="h-8 px-3 text-xs">
                        Open
                      </LinkButton>
                      <ActionButton action={toggleCoursePublish} fields={{ id: c.id }} variant={c.isPublished ? "secondary" : "soft"}>
                        {c.isPublished ? "Unpublish" : "Publish"}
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
