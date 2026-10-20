import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";

export const GET = handle(async (req) => {
  await requireUser(req);
  const branches = await db.branch.findMany({
    where: { isActive: true },
    orderBy: [{ order: "asc" }, { code: "asc" }],
    include: {
      _count: { select: { papers: { where: { isPublished: true } } } },
      courses: { where: { isPublished: true }, select: { examYear: true }, orderBy: { examYear: "desc" }, take: 1 },
    },
  });

  return Response.json({
    branches: branches.map((b) => ({
      code: b.code,
      name: b.name,
      order: b.order,
      paperCount: b._count.papers,
      courseYear: b.courses[0]?.examYear ?? null,
    })),
  });
});
