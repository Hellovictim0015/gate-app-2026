import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";
import { getPublishedTopic } from "@/lib/api/published";
import { publicQuestion } from "@/lib/api/serializers";

// PYQs tagged with this topic, newest first. Answers via POST /papers/:paperId/questions/:number/check.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/pyqs">) => {
  await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);

  const questions = await db.question.findMany({
    where: { topicId: topic.id, paper: { isPublished: true, branch: { isActive: true } } },
    include: { paper: { include: { branch: true } } },
    orderBy: [{ paper: { year: "desc" } }, { number: "asc" }],
  });

  return Response.json({
    topic: { id: topic.id, name: topic.name },
    questions: questions.map((q) => ({
      ...publicQuestion(q),
      paper: { id: q.paper.id, branchCode: q.paper.branch.code, year: q.paper.year, session: q.paper.session },
    })),
  });
});
