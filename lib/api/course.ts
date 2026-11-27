import "server-only";
import { db } from "@/lib/db";
import type { Course, CourseSection, Subject } from "@/lib/db-types";
import { courseAccess } from "@/lib/payments/razorpay";

type SubjectRow = Subject & { topicCount: number };

/** Published course row joined to its (active) branch. */
export type CourseWithBranch = Course & { branchCode: string; branchName: string };

export const PUBLISHED_COURSES = `
  SELECT c.*, b.code AS branchCode, b.name AS branchName
    FROM courses c JOIN branches b ON b.id = c.branchId
   WHERE c.isPublished = 1 AND b.isActive = 1`;

/** `{ course }` body of GET /branches/:code/course and GET /courses/:id: sections with their subjects. */
export async function courseBody(course: CourseWithBranch, userId: string | null) {
  const sections = await db.query<CourseSection>(
    "SELECT * FROM course_sections WHERE courseId = ? ORDER BY `order`",
    [course.id],
  );
  const subjects = sections.length
    ? await db.query<SubjectRow>(
        `SELECT s.*, (SELECT COUNT(*) FROM topics t WHERE t.subjectId = s.id AND t.isPublished = 1) AS topicCount
           FROM subjects s WHERE s.sectionId IN (?) ORDER BY s.\`order\``,
        [sections.map((s) => s.id)],
      )
    : [];

  return {
    course: {
      id: course.id,
      branch: { code: course.branchCode, name: course.branchName },
      examYear: course.examYear,
      title: course.title,
      access: await courseAccess(userId, course),
      subjectCount: subjects.length,
      sections: sections.map((s) => ({
        id: s.id,
        name: s.name,
        order: s.order,
        subjects: subjects
          .filter((sub) => sub.sectionId === s.id)
          .map((sub) => ({ id: sub.id, name: sub.name, order: sub.order, topicCount: sub.topicCount })),
      })),
    },
  };
}
