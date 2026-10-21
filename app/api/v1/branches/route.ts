import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";

type Row = { code: string; name: string; order: number; paperCount: number; courseYear: number | null };

export const GET = handle(async (req) => {
  await requireUser(req);
  const branches = await db.query<Row>(
    `SELECT b.code, b.name, b.\`order\`,
            (SELECT COUNT(*) FROM papers p WHERE p.branchId = b.id AND p.isPublished = 1) AS paperCount,
            (SELECT MAX(c.examYear) FROM courses c WHERE c.branchId = b.id AND c.isPublished = 1) AS courseYear
       FROM branches b
      WHERE b.isActive = 1
      ORDER BY b.\`order\`, b.code`,
  );
  return Response.json({ branches });
});
