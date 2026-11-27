import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Lesson } from "@/lib/db-types";
import { handle, notFound } from "@/lib/api/http";
import { getPublishedTopic } from "@/lib/api/published";
import { requireTopicAccess } from "@/lib/payments/razorpay";

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/lesson">) => {
  const user = await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);
  await requireTopicAccess(user.id, topic.id);
  const lesson = await db.one<Lesson>("SELECT * FROM lessons WHERE topicId = ?", [topic.id]);
  if (!lesson) throw notFound("Lesson");

  return Response.json({
    topic: { id: topic.id, name: topic.name, subject: { id: topic.subjectId, name: topic.subjectName } },
    lesson: { id: lesson.id, blocks: lesson.blocks, updatedAt: lesson.updatedAt },
  });
});
