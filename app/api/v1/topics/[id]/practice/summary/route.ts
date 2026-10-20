import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";
import { getPracticeAttempt } from "@/lib/api/practice";
import { getPublishedTopic } from "@/lib/api/published";

const LEVELS = ["EASY", "MEDIUM", "HARD"] as const;

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/practice/summary">) => {
  const user = await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);

  const [available, attempt] = await Promise.all([
    db.practiceMcq.groupBy({ by: ["difficulty"], where: { topicId: topic.id }, _count: true }),
    getPracticeAttempt(user.id, topic.id),
  ]);
  const answers = attempt
    ? await db.attemptAnswer.findMany({
        where: { attemptId: attempt.id, practiceMcqId: { not: null } },
        include: { practiceMcq: { select: { difficulty: true, tag: true } } },
      })
    : [];

  const levels = LEVELS.map((level) => {
    const at = answers.filter((a) => a.practiceMcq?.difficulty === level);
    return {
      difficulty: level,
      total: available.find((g) => g.difficulty === level)?._count ?? 0,
      answered: at.length,
      correct: at.filter((a) => a.isCorrect).length,
    };
  });

  const wrongByTag = new Map<string, number>();
  for (const a of answers) {
    if (a.isCorrect === false && a.practiceMcq?.tag) {
      wrongByTag.set(a.practiceMcq.tag, (wrongByTag.get(a.practiceMcq.tag) ?? 0) + 1);
    }
  }

  const answered = answers.length;
  const correct = answers.filter((a) => a.isCorrect).length;
  return Response.json({
    topic: { id: topic.id, name: topic.name, subjectId: topic.subjectId },
    attemptId: attempt?.id ?? null,
    total: levels.reduce((s, l) => s + l.total, 0),
    answered,
    correct,
    wrong: answered - correct,
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
    timeTakenSec: answers.reduce((s, a) => s + (a.timeTakenSec ?? 0), 0),
    levels,
    weakAreas: [...wrongByTag.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([tag, wrong]) => ({ tag, wrong })),
  });
});
