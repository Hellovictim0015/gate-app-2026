import { z } from "zod";
import { optionalUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, notFound, readQuery } from "@/lib/api/http";
import { getActiveBranch } from "@/lib/api/published";
import { courseBody, PUBLISHED_COURSES, type CourseWithBranch } from "@/lib/api/course";

const query = z.object({ year: z.coerce.number().int().min(2000).max(2100).optional() });

// Latest published course for the branch (or ?year=2027), with sections and subjects.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/branches/[code]/course">) => {
  const user = await optionalUser(req);
  const branch = await getActiveBranch((await ctx.params).code);
  const { year } = readQuery(req, query);

  const course = await db.one<CourseWithBranch>(
    `${PUBLISHED_COURSES} AND c.branchId = ? ${year ? "AND c.examYear = ?" : ""}
      ORDER BY c.examYear DESC LIMIT 1`,
    year ? [branch.id, year] : [branch.id],
  );
  if (!course) throw notFound("Course");
  return Response.json(await courseBody(course, user?.id ?? null));
});
