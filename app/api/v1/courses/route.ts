import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";
import { PUBLISHED_COURSES, type CourseWithBranch } from "@/lib/api/course";

type Row = CourseWithBranch & { sectionCount: number; subjectCount: number; topicCount: number };

// Every published prep course, newest exam year first.
export const GET = handle(async (req) => {
  await requireUser(req);
  const rows = await db.query<Row>(
    `SELECT x.*,
            (SELECT COUNT(*) FROM course_sections s WHERE s.courseId = x.id) AS sectionCount,
            (SELECT COUNT(*) FROM subjects su JOIN course_sections s ON s.id = su.sectionId WHERE s.courseId = x.id) AS subjectCount,
            (SELECT COUNT(*) FROM topics t JOIN subjects su ON su.id = t.subjectId JOIN course_sections s ON s.id = su.sectionId
              WHERE s.courseId = x.id AND t.isPublished = 1) AS topicCount
       FROM (${PUBLISHED_COURSES}) x
       JOIN branches b ON b.id = x.branchId
      ORDER BY x.examYear DESC, b.\`order\`, b.code`,
  );
  return Response.json({
    courses: rows.map((c) => ({
      id: c.id,
      branch: { code: c.branchCode, name: c.branchName },
      examYear: c.examYear,
      title: c.title,
      sectionCount: c.sectionCount,
      subjectCount: c.subjectCount,
      topicCount: c.topicCount,
    })),
  });
});
