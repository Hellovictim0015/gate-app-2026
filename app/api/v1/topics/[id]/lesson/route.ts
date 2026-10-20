import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, notFound } from "@/lib/api/http";
import { getPublishedTopic } from "@/lib/api/published";

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/lesson">) => {
  await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);
  const lesson = await db.lesson.findUnique({ where: { topicId: topic.id } });
  if (!lesson) throw notFound("Lesson");

  return Response.json({
    topic: { id: topic.id, name: topic.name, subject: { id: topic.subject.id, name: topic.subject.name } },
    lesson: { id: lesson.id, blocks: lesson.blocks, updatedAt: lesson.updatedAt },
  });
});
