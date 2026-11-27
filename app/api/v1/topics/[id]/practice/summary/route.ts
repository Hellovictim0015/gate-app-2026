import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";
import { getPracticeAttempt } from "@/lib/api/practice";
import { getPublishedTopic } from "@/lib/api/published";
import { requireTopicAccess } from "@/lib/payments/razorpay";

const LEVELS = ["EASY", "MEDIUM", "HARD"] as const;

type AnswerRow = { isCorrect: boolean | null; timeTakenSec: number | null; difficulty: string; tag: string | null };

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/practice/summary">) => {
  const user = await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);
  await requireTopicAccess(user.id, topic.id);

  const [available, attempt] = await Promise.all([
    db.query<{ difficulty: string; n: number }>(
      "SELECT difficulty, COUNT(*) AS n FROM practice_mcqs WHERE topicId = ? GROUP BY difficulty",
      [topic.id],
    ),
    getPracticeAttempt(user.id, topic.id),
  ]);
  const answers = attempt
    ? await db.query<AnswerRow>(
        `SELECT aa.isCorrect, aa.timeTakenSec, m.difficulty, m.tag
           FROM attempt_answers aa JOIN practice_mcqs m ON m.id = aa.practiceMcqId
          WHERE aa.attemptId = ?`,
        [attempt.id],
      )
    : [];

  const levels = LEVELS.map((level) => {
    const at = answers.filter((a) => a.difficulty === level);
    return {
      difficulty: level,
      total: available.find((g) => g.difficulty === level)?.n ?? 0,
      answered: at.length,
      correct: at.filter((a) => a.isCorrect).length,
    };
  });

  const wrongByTag = new Map<string, number>();
  for (const a of answers) {
    if (a.isCorrect === false && a.tag) wrongByTag.set(a.tag, (wrongByTag.get(a.tag) ?? 0) + 1);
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
