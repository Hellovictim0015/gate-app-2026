import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { AttemptAnswer, PracticeMcq } from "@/lib/db-types";
import { handle, readQuery } from "@/lib/api/http";
import { getPracticeAttempt } from "@/lib/api/practice";
import { getPublishedTopic } from "@/lib/api/published";
import { publicMcq } from "@/lib/api/serializers";
import { practiceQuery } from "@/lib/validation/api";
import { requireTopicAccess } from "@/lib/payments/razorpay";

// Paged practice MCQs. Unanswered items have no answer; answered items include the user's
// choice plus the correct option and explanation, so the palette can be restored.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/practice">) => {
  const user = await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);
  await requireTopicAccess(user.id, topic.id);
  const { difficulty, page, pageSize } = readQuery(req, practiceQuery);

  const levelSql = difficulty !== "ALL" ? "AND difficulty = ?" : "";
  const levelArgs = difficulty !== "ALL" ? [difficulty] : [];
  const [totalRow, mcqs, byDifficulty, attempt] = await Promise.all([
    db.one<{ total: number }>(`SELECT COUNT(*) AS total FROM practice_mcqs WHERE topicId = ? ${levelSql}`, [
      topic.id,
      ...levelArgs,
    ]),
    db.query<PracticeMcq>(
      `SELECT * FROM practice_mcqs WHERE topicId = ? ${levelSql} ORDER BY \`order\`, createdAt LIMIT ? OFFSET ?`,
      [topic.id, ...levelArgs, pageSize, (page - 1) * pageSize],
    ),
    db.query<{ difficulty: string; n: number }>(
      "SELECT difficulty, COUNT(*) AS n FROM practice_mcqs WHERE topicId = ? GROUP BY difficulty",
      [topic.id],
    ),
    getPracticeAttempt(user.id, topic.id),
  ]);
  const total = totalRow?.total ?? 0;
  const ids = mcqs.map((m) => m.id);

  const [answers, bookmarks] = ids.length
    ? await Promise.all([
        attempt
          ? db.query<AttemptAnswer>("SELECT * FROM attempt_answers WHERE attemptId = ? AND practiceMcqId IN (?)", [
              attempt.id,
              ids,
            ])
          : Promise.resolve([] as AttemptAnswer[]),
        db.query<{ practiceMcqId: string }>(
          "SELECT practiceMcqId FROM bookmarks WHERE userId = ? AND practiceMcqId IN (?)",
          [user.id, ids],
        ),
      ])
    : [[], []];
  const answerOf = new Map(answers.map((a) => [a.practiceMcqId, a]));
  const saved = new Set(bookmarks.map((b) => b.practiceMcqId));
  const counts = Object.fromEntries(byDifficulty.map((g) => [g.difficulty, g.n]));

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
