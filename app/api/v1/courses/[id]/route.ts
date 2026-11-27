import { optionalUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, notFound } from "@/lib/api/http";
import { courseBody, PUBLISHED_COURSES, type CourseWithBranch } from "@/lib/api/course";

// One published course with its sections and subjects (same body as /branches/:code/course).
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/courses/[id]">) => {
  const user = await optionalUser(req);
  const course = await db.one<CourseWithBranch>(`${PUBLISHED_COURSES} AND c.id = ?`, [(await ctx.params).id]);
  if (!course) throw notFound("Course");
  return Response.json(await courseBody(course, user?.id ?? null));
});
