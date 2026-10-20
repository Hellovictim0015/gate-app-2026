import "server-only";
import { db } from "@/lib/db";

/** The user's single running practice attempt for a topic; created on first answer. */
export async function getPracticeAttempt(userId: string, topicId: string, create: true): Promise<{ id: string }>;
export async function getPracticeAttempt(userId: string, topicId: string, create?: false): Promise<{ id: string } | null>;
export async function getPracticeAttempt(userId: string, topicId: string, create = false) {
  const existing = await db.attempt.findFirst({
    where: { userId, topicId, kind: "PRACTICE" },
    orderBy: { startedAt: "asc" },
    select: { id: true },
  });
  if (existing || !create) return existing;
  return db.attempt.create({ data: { userId, topicId, kind: "PRACTICE" }, select: { id: true } });
}

/** Recomputes the cached counters on a practice attempt from its answers. */
export async function refreshPracticeTotals(attemptId: string) {
  const answers = await db.attemptAnswer.findMany({
    where: { attemptId },
    select: { isCorrect: true, timeTakenSec: true },
  });
  const correctCount = answers.filter((a) => a.isCorrect).length;
  const wrongCount = answers.length - correctCount;
  await db.attempt.update({
    where: { id: attemptId },
    data: {
      correctCount,
      wrongCount,
      score: correctCount,
      maxScore: answers.length,
      timeTakenSec: answers.reduce((s, a) => s + (a.timeTakenSec ?? 0), 0),
    },
  });
}
