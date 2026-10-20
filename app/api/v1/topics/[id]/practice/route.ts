import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, readQuery } from "@/lib/api/http";
import { getPracticeAttempt } from "@/lib/api/practice";
import { getPublishedTopic } from "@/lib/api/published";
import { publicMcq } from "@/lib/api/serializers";
import { practiceQuery } from "@/lib/validation/api";

// Paged practice MCQs. Unanswered items have no answer; answered items include the user's
// choice plus the correct option and explanation, so the palette can be restored.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/practice">) => {
  const user = await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);
  const { difficulty, page, pageSize } = readQuery(req, practiceQuery);

  const where = { topicId: topic.id, ...(difficulty !== "ALL" && { difficulty }) };
  const [total, mcqs, byDifficulty, attempt] = await Promise.all([
    db.practiceMcq.count({ where }),
    db.practiceMcq.findMany({
      where,
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    db.practiceMcq.groupBy({ by: ["difficulty"], where: { topicId: topic.id }, _count: true }),
    getPracticeAttempt(user.id, topic.id),
  ]);

  const [answers, bookmarks] = await Promise.all([
    attempt
      ? db.attemptAnswer.findMany({
          where: { attemptId: attempt.id, practiceMcqId: { in: mcqs.map((m) => m.id) } },
        })
      : [],
    db.bookmark.findMany({
      where: { userId: user.id, practiceMcqId: { in: mcqs.map((m) => m.id) } },
      select: { practiceMcqId: true },
    }),
  ]);
  const answerOf = new Map(answers.map((a) => [a.practiceMcqId, a]));
  const saved = new Set(bookmarks.map((b) => b.practiceMcqId));
  const counts = Object.fromEntries(byDifficulty.map((g) => [g.difficulty, g._count]));

  return Response.json({
    topic: { id: topic.id, name: topic.name },
    difficulty,
    page,
    pageSize,
    total,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    counts: { EASY: counts.EASY ?? 0, MEDIUM: counts.MEDIUM ?? 0, HARD: counts.HARD ?? 0 },
    items: mcqs.map((m, i) => {
      const a = answerOf.get(m.id);
      return {
        ...publicMcq(m),
        position: (page - 1) * pageSize + i + 1,
        isBookmarked: saved.has(m.id),
        answer: a
          ? {
              selectedOption: a.selectedOptions[0] ?? null,
              isCorrect: a.isCorrect,
              correctOption: m.correctOption,
              explanation: m.explanation,
            }
          : null,
      };
    }),
  });
});
