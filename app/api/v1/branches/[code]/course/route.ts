import { z } from "zod";
import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, notFound, readQuery } from "@/lib/api/http";
import { getActiveBranch } from "@/lib/api/published";

const query = z.object({ year: z.coerce.number().int().min(2000).max(2100).optional() });

// Latest published course for the branch (or ?year=2027), with sections and subjects.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/branches/[code]/course">) => {
  await requireUser(req);
  const branch = await getActiveBranch((await ctx.params).code);
  const { year } = readQuery(req, query);

  const course = await db.course.findFirst({
    where: { branchId: branch.id, isPublished: true, ...(year && { examYear: year }) },
    orderBy: { examYear: "desc" },
    include: {
      sections: {
        orderBy: { order: "asc" },
        include: {
          subjects: {
            orderBy: { order: "asc" },
            include: { _count: { select: { topics: { where: { isPublished: true } } } } },
          },
        },
      },
    },
  });
  if (!course) throw notFound("Course");

  return Response.json({
    course: {
      id: course.id,
      branch: { code: branch.code, name: branch.name },
      examYear: course.examYear,
      title: course.title,
      subjectCount: course.sections.reduce((n, s) => n + s.subjects.length, 0),
      sections: course.sections.map((s) => ({
        id: s.id,
        name: s.name,
        order: s.order,
        subjects: s.subjects.map((sub) => ({
          id: sub.id,
          name: sub.name,
          order: sub.order,
          topicCount: sub._count.topics,
        })),
      })),
    },
  });
});
