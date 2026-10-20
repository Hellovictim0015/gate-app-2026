import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, notFound } from "@/lib/api/http";

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/subjects/[id]/topics">) => {
  const user = await requireUser(req);
  const subject = await db.subject.findFirst({
    where: { id: (await ctx.params).id, section: { course: { isPublished: true } } },
    include: {
      topics: {
        where: { isPublished: true },
        orderBy: { order: "asc" },
        include: {
          lesson: { select: { id: true } },
          _count: { select: { practiceMcqs: true, questions: true } },
        },
      },
    },
  });
  if (!subject) throw notFound("Subject");

  // Practice progress per topic, from the user's open practice attempts.
  const attempts = await db.attempt.findMany({
    where: { userId: user.id, kind: "PRACTICE", topicId: { in: subject.topics.map((t) => t.id) } },
    select: { topicId: true, correctCount: true, wrongCount: true },
  });
  const progress = new Map(attempts.map((a) => [a.topicId, a]));

  return Response.json({
    subject: { id: subject.id, name: subject.name },
    topics: subject.topics.map((t) => {
      const p = progress.get(t.id);
      return {
        id: t.id,
        name: t.name,
        group: t.group,
        order: t.order,
        hasLesson: !!t.lesson,
        practiceCount: t._count.practiceMcqs,
        pyqCount: t._count.questions,
        answeredCount: p ? p.correctCount + p.wrongCount : 0,
        correctCount: p?.correctCount ?? 0,
      };
    }),
  });
});
