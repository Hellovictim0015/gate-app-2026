import { z } from "zod";
import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Course, CourseSection, Subject } from "@/lib/db-types";
import { handle, notFound, readQuery } from "@/lib/api/http";
import { getActiveBranch } from "@/lib/api/published";

const query = z.object({ year: z.coerce.number().int().min(2000).max(2100).optional() });

type SubjectRow = Subject & { topicCount: number };

// Latest published course for the branch (or ?year=2027), with sections and subjects.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/branches/[code]/course">) => {
  await requireUser(req);
  const branch = await getActiveBranch((await ctx.params).code);
  const { year } = readQuery(req, query);

  const course = await db.one<Course>(
    `SELECT * FROM courses WHERE branchId = ? AND isPublished = 1 ${year ? "AND examYear = ?" : ""}
      ORDER BY examYear DESC LIMIT 1`,
    year ? [branch.id, year] : [branch.id],
  );
  if (!course) throw notFound("Course");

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

  return Response.json({
    course: {
      id: course.id,
      branch: { code: branch.code, name: branch.name },
      examYear: course.examYear,
      title: course.title,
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
  });
});
