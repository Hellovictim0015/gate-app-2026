import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import type { Branch, Course as CourseRow, CourseSection, Subject, Topic } from "@/lib/db-types";
import { deleteCourse, deleteSection, deleteSubject, deleteTopic, toggleCoursePublish, toggleTopicPublish } from "@/lib/admin/actions/courses";
import { PageShell } from "@/components/admin/page-shell";
import { ActionButton } from "@/components/admin/forms";
import { Badge, Card, Empty, PageHeader, PublishedBadge } from "@/components/admin/ui";
import { CourseForm } from "../course-form";
import { CloneForm, NodeForm } from "./tree-forms";

export const metadata: Metadata = { title: "Course" };

const PRACTICE_TARGET = 100;

export default function CoursePage({ params }: PageProps<"/admin/courses/[id]">) {
  return (
    <PageShell>
      <Course params={params} />
    </PageShell>
  );
}

async function Course({ params }: { params: PageProps<"/admin/courses/[id]">["params"] }) {
  await requireAdmin();
  const { id } = await params;
  const row = await db.one<CourseRow & { branchName: string }>(
    "SELECT c.*, b.name AS branchName FROM courses c JOIN branches b ON b.id = c.branchId WHERE c.id = ?",
    [id],
  );
  if (!row) notFound();
  const [sections, subjects, topics, branches] = await Promise.all([
    db.query<CourseSection>("SELECT * FROM course_sections WHERE courseId = ? ORDER BY `order`", [id]),
    db.query<Subject>(
      "SELECT su.* FROM subjects su JOIN course_sections s ON s.id = su.sectionId WHERE s.courseId = ? ORDER BY su.`order`",
      [id],
    ),
    db.query<Topic & { hasLesson: number; mcqCount: number; pyqCount: number }>(
      `SELECT t.*,
              EXISTS (SELECT 1 FROM lessons l WHERE l.topicId = t.id) AS hasLesson,
              (SELECT COUNT(*) FROM practice_mcqs m WHERE m.topicId = t.id) AS mcqCount,
              (SELECT COUNT(*) FROM questions q WHERE q.topicId = t.id) AS pyqCount
         FROM topics t JOIN subjects su ON su.id = t.subjectId JOIN course_sections s ON s.id = su.sectionId
        WHERE s.courseId = ? ORDER BY t.\`order\``,
      [id],
    ),
    db.query<Branch>("SELECT * FROM branches ORDER BY `order`, code"),
  ]);
  const course = {
    ...row,
    sections: sections.map((s) => ({
      ...s,
      subjects: subjects
        .filter((su) => su.sectionId === s.id)
        .map((su) => ({ ...su, topics: topics.filter((t) => t.subjectId === su.id) })),
    })),
  };

  const groups = [...new Set(course.sections.flatMap((s) => s.subjects.flatMap((sub) => sub.topics.map((t) => t.group))).filter(Boolean))];
  // Subjects are numbered 01, 02… across the whole course, as in the app.
  const subjectNo = new Map(course.sections.flatMap((s) => s.subjects).map((s, i) => [s.id, i + 1]));

  return (
    <>
      <PageHeader
        back={{ href: "/admin/courses", label: "Courses" }}
        eyebrow={`${course.branchName} · GATE ${course.examYear}`}
        title={course.title}
        actions={
          <>
            <PublishedBadge published={course.isPublished} />
            <ActionButton action={toggleCoursePublish} fields={{ id: course.id }} variant={course.isPublished ? "secondary" : "primary"} small={false}>
              {course.isPublished ? "Unpublish course" : "Publish course"}
            </ActionButton>
          </>
        }
      />
      <p className="-mt-3 mb-6 text-sm text-muted">
        The app shows a topic only when both the course and the topic are published.
      </p>

      <datalist id="topic-groups">
        {groups.map((g) => (
          <option key={g} value={g!} />
        ))}
      </datalist>

      <div className="flex flex-col gap-6">
        {course.sections.map((section) => (
          <Card
            key={section.id}
            title={
              <span>
                <span className="mr-2 font-mono text-muted">{section.order}</span>
                {section.name}
                <span className="ml-2 text-xs font-semibold text-muted">{section.subjects.length} subjects</span>
              </span>
            }
            actions={
              <ActionButton
                action={deleteSection}
                fields={{ id: section.id }}
                variant="danger"
                confirm={
                  section.subjects.length === 0
                    ? `Delete section "${section.name}"?`
                    : `Delete section "${section.name}" with ${section.subjects.length} subjects and ${section.subjects.reduce((n, s) => n + s.topics.length, 0)} topics (lessons and MCQs too)? This cannot be undone.`
                }
              >
                Delete
              </ActionButton>
            }
          >
            <details className="mb-4">
              <summary className="cursor-pointer text-xs font-bold text-accent-ink">Rename section</summary>
              <div className="mt-2">
                <NodeForm kind="section" defaults={section} submitLabel="Save" />
              </div>
            </details>

            <div className="flex flex-col gap-3">
              {section.subjects.map((subject) => {
                const published = subject.topics.filter((t) => t.isPublished).length;
                return (
                  <details key={subject.id} className="group rounded-xl border border-line">
                    <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 hover:bg-bg">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-accent-soft font-mono text-xs font-bold text-accent-ink">
                        {String(subjectNo.get(subject.id)).padStart(2, "0")}
                      </span>
                      <span className="flex-1 font-semibold">{subject.name}</span>
                      <span className="text-xs text-muted">
                        {published}/{subject.topics.length} topics published
                      </span>
                      <span className="text-muted transition-transform group-open:rotate-90">›</span>
                    </summary>
                    <div className="border-t border-line px-4 py-4">
                      {subject.topics.length === 0 ? (
                        <Empty>No topics yet.</Empty>
                      ) : (
                        <ul className="divide-y divide-line rounded-xl border border-line">
                          {subject.topics.map((t) => (
                            <li key={t.id} className="flex flex-wrap items-center gap-3 px-3 py-2.5">
                              <span className="w-8 font-mono text-xs text-muted">{t.order}</span>
                              <Link href={`/admin/topics/${t.id}`} className="min-w-40 flex-1 font-semibold hover:text-accent-ink">
                                {t.name}
                                {t.group && <span className="ml-2 text-xs font-normal text-muted">{t.group}</span>}
                              </Link>
                              <div className="flex flex-wrap items-center gap-1.5">
                                {t.hasLesson === 1 ? <Badge tone="ok">Lesson</Badge> : <Badge tone="warn">No lesson</Badge>}
                                <Badge tone={t.mcqCount >= PRACTICE_TARGET ? "ok" : "neutral"} mono>
                                  {t.mcqCount}/{PRACTICE_TARGET} MCQs
                                </Badge>
                                <Badge mono>{t.pyqCount} PYQs</Badge>
                                <PublishedBadge published={t.isPublished} />
                              </div>
                              <ActionButton action={toggleTopicPublish} fields={{ id: t.id }} variant={t.isPublished ? "secondary" : "soft"}>
                                {t.isPublished ? "Unpublish" : "Publish"}
                              </ActionButton>
                              <ActionButton
                                action={deleteTopic}
                                fields={{ id: t.id }}
                                variant="danger"
                                confirm={`Delete "${t.name}" with its lesson and ${t.mcqCount} MCQs? Linked PYQs are kept but unlinked.`}
                              >
                                Delete
                              </ActionButton>
                            </li>
                          ))}
                        </ul>
                      )}
                      <div className="mt-4 rounded-xl bg-bg p-3">
                        <NodeForm
                          kind="topic"
                          parentId={subject.id}
                          defaults={{ order: (subject.topics.at(-1)?.order ?? 0) + 1, group: subject.topics.at(-1)?.group }}
                          submitLabel="Add topic"
                        />
                      </div>
                      <details className="mt-3">
                        <summary className="cursor-pointer text-xs font-bold text-accent-ink">Rename or delete subject</summary>
                        <div className="mt-2 flex flex-col gap-3">
                          <NodeForm kind="subject" defaults={subject} submitLabel="Save" />
                          <div>
                            <ActionButton
                              action={deleteSubject}
                              fields={{ id: subject.id }}
                              variant="danger"
                              confirm={`Delete "${subject.name}" with ${subject.topics.length} topics, their lessons and MCQs?`}
                            >
                              Delete subject
                            </ActionButton>
                          </div>
                        </div>
                      </details>
                    </div>
                  </details>
                );
              })}
            </div>
            <div className="mt-4 rounded-xl border-2 border-dotted border-line-2 p-3">
              <NodeForm kind="subject" parentId={section.id} defaults={{ order: (section.subjects.at(-1)?.order ?? 0) + 1 }} submitLabel="Add subject" />
            </div>
          </Card>
        ))}

        <Card title="Add a section">
          <NodeForm kind="section" parentId={course.id} defaults={{ order: (course.sections.at(-1)?.order ?? 0) + 1 }} submitLabel="Add section" />
        </Card>

        <Card title="Course settings">
          <CourseForm branches={branches.map((b) => ({ id: b.id, code: b.code, name: b.name }))} defaults={course} />
          <div className="mt-6 border-t border-line pt-5">
            <CloneForm courseId={course.id} nextYear={course.examYear + 1} />
            <p className="mt-1.5 text-xs text-muted">Copies sections, subjects and topics as drafts. Lessons and MCQs are not copied.</p>
          </div>
          <div className="mt-6 border-t border-line pt-5">
            <ActionButton
              action={deleteCourse}
              fields={{ id: course.id }}
              variant="danger"
              small={false}
              confirm={`Delete ${course.title} with all its topics, lessons and practice MCQs? This cannot be undone.`}
            >
              Delete course
            </ActionButton>
          </div>
        </Card>
      </div>
    </>
  );
}
