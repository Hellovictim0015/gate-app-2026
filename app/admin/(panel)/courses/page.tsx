import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Branch, Course } from "@/lib/db-types";
import { deleteCourse, toggleCoursePublish } from "@/lib/admin/actions/courses";
import { PageShell } from "@/components/admin/page-shell";
import { ActionButton } from "@/components/admin/forms";
import { Badge, Card, Empty, LinkButton, PageHeader, PublishedBadge, Table } from "@/components/admin/ui";
import { CourseForm } from "./course-form";
import { PriceForm } from "./price-form";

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
    db.query<Course & { branchCode: string; sectionCount: number; subjectCount: number; topicCount: number }>(
      `SELECT c.*, b.code AS branchCode,
              (SELECT COUNT(*) FROM course_sections s WHERE s.courseId = c.id) AS sectionCount,
              (SELECT COUNT(*) FROM subjects su JOIN course_sections s ON s.id = su.sectionId WHERE s.courseId = c.id) AS subjectCount,
              (SELECT COUNT(*) FROM topics t JOIN subjects su ON su.id = t.subjectId JOIN course_sections s ON s.id = su.sectionId
                WHERE s.courseId = c.id) AS topicCount
         FROM courses c JOIN branches b ON b.id = c.branchId
        ORDER BY c.examYear DESC, b.\`order\``,
    ),
    db.query<Branch>("SELECT * FROM branches ORDER BY `order`, code"),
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
              <th>Price</th>
              <th className="text-right">Sections</th>
              <th className="text-right">Subjects</th>
              <th className="text-right">Topics</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => {
              return (
                <tr key={c.id}>
                  <td>
                    <Link href={`/admin/courses/${c.id}`} className="flex items-center gap-2 hover:text-accent-ink">
                      <Badge tone="accent" mono>
                        {c.branchCode} {c.examYear}
                      </Badge>
                      <span className="font-semibold">{c.title}</span>
                    </Link>
                  </td>
                  <td>
                    <PublishedBadge published={c.isPublished} />
                  </td>
                  <td>
                    <PriceForm id={c.id} rupees={c.price / 100} />
                  </td>
                  <td className="text-right font-mono">{c.sectionCount}</td>
                  <td className="text-right font-mono">{c.subjectCount}</td>
                  <td className="text-right font-mono">{c.topicCount}</td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <LinkButton href={`/admin/courses/${c.id}`} className="h-8 px-3 text-xs">
                        Open
                      </LinkButton>
                      <ActionButton action={toggleCoursePublish} fields={{ id: c.id }} variant={c.isPublished ? "secondary" : "soft"}>
                        {c.isPublished ? "Unpublish" : "Publish"}
                      </ActionButton>
                      <ActionButton
                        action={deleteCourse}
                        fields={{ id: c.id }}
                        variant="danger"
                        confirm={`Delete ${c.branchCode} ${c.examYear} "${c.title}" with ${c.topicCount} topics, their lessons and MCQs? This cannot be undone.`}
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
