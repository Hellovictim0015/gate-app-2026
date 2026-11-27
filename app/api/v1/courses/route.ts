import { optionalUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, readQuery } from "@/lib/api/http";
import { cached } from "@/lib/api/cache";
import { paginate, pagingQuery } from "@/lib/api/paging";
import { PUBLISHED_COURSES, type CourseWithBranch } from "@/lib/api/course";
import { paymentsEnabled } from "@/lib/payments/razorpay";

type Row = CourseWithBranch & { sectionCount: number; subjectCount: number; topicCount: number };

// Every published prep course, newest exam year first.
export const GET = handle(async (req) => {
  const user = await optionalUser(req);
  const paging = readQuery(req, pagingQuery(50));
  // The course list itself is the same for everyone (30 s cache); only the lock state is per user.
  const all = await cached("courses:list", 30_000, () => db.query<Row>(
    `SELECT x.*,
            (SELECT COUNT(*) FROM course_sections s WHERE s.courseId = x.id) AS sectionCount,
            (SELECT COUNT(*) FROM subjects su JOIN course_sections s ON s.id = su.sectionId WHERE s.courseId = x.id) AS subjectCount,
            (SELECT COUNT(*) FROM topics t JOIN subjects su ON su.id = t.subjectId JOIN course_sections s ON s.id = su.sectionId
              WHERE s.courseId = x.id AND t.isPublished = 1) AS topicCount
       FROM (${PUBLISHED_COURSES}) x
       JOIN branches b ON b.id = x.branchId
      ORDER BY x.examYear DESC, b.\`order\`, b.code`,
  ));
  const { items: rows, pageInfo } = paginate(all, paging);
  const enabled = await paymentsEnabled();
  const owned = new Set(
    user
      ? (await db.query<{ courseId: string }>("SELECT courseId FROM course_purchases WHERE userId = ?", [user.id])).map((r) => r.courseId)
      : [],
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
      access: {
        price: c.price,
        currency: "INR",
        paid: enabled && c.price > 0,
        owned: c.price > 0 && owned.has(c.id),
        locked: enabled && c.price > 0 && !owned.has(c.id),
        gatewayOn: enabled,
      },
    })),
    pageInfo,
  });
});
