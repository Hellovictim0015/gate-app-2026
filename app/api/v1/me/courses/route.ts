import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, readQuery } from "@/lib/api/http";
import { offsetOf, pageInfo, pagingQuery } from "@/lib/api/paging";

type Row = {
  id: string;
  title: string;
  examYear: number;
  branchCode: string;
  branchName: string;
  purchasedAt: Date;
  price: number;
};

// The courses the signed-in user has bought, newest first (profile → My courses).
export const GET = handle(async (req) => {
  const user = await requireUser(req);
  const paging = readQuery(req, pagingQuery(50));
  const [rows, total] = await Promise.all([
    db.query<Row>(
      `SELECT c.id, c.title, c.examYear, c.price, b.code AS branchCode, b.name AS branchName, cp.createdAt AS purchasedAt
         FROM course_purchases cp
         JOIN courses c ON c.id = cp.courseId
         JOIN branches b ON b.id = c.branchId
        WHERE cp.userId = ? AND c.isPublished = 1
        ORDER BY cp.createdAt DESC LIMIT ? OFFSET ?`,
      [user.id, paging.limit, offsetOf(paging)],
    ),
    db.one<{ n: number }>(
      "SELECT COUNT(*) AS n FROM course_purchases cp JOIN courses c ON c.id = cp.courseId WHERE cp.userId = ? AND c.isPublished = 1",
      [user.id],
    ),
  ]);
  return Response.json({
    courses: rows.map((c) => ({
      id: c.id,
      title: c.title,
      examYear: c.examYear,
      branch: { code: c.branchCode, name: c.branchName },
      purchasedAt: c.purchasedAt,
      paidAmount: c.price,
    })),
    pageInfo: pageInfo(paging, total?.n ?? 0),
  });
});
