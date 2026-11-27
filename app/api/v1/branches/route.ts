import { optionalUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, readQuery } from "@/lib/api/http";
import { cached } from "@/lib/api/cache";
import { paginate, pagingQuery } from "@/lib/api/paging";

type Row = { code: string; name: string; order: number; paperCount: number; courseYear: number | null };

// Same for every user, so it is loaded once every 30 s.
const loadBranches = () =>
  cached("branches", 30_000, () =>
    db.query<Row>(
    `SELECT b.code, b.name, b.\`order\`,
            (SELECT COUNT(*) FROM papers p WHERE p.branchId = b.id AND p.isPublished = 1) AS paperCount,
            (SELECT MAX(c.examYear) FROM courses c WHERE c.branchId = b.id AND c.isPublished = 1) AS courseYear
       FROM branches b
      WHERE b.isActive = 1
      ORDER BY b.\`order\`, b.code`,
    ),
  );

export const GET = handle(async (req) => {
  await optionalUser(req);
  const paging = readQuery(req, pagingQuery(50));
  const { items, pageInfo } = paginate(await loadBranches(), paging);
  return Response.json({ branches: items, pageInfo });
});
