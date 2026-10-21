import "server-only";
import { db, newId } from "@/lib/db";

/** The user's single running practice attempt for a topic; created on first answer. */
export async function getPracticeAttempt(userId: string, topicId: string, create: true): Promise<{ id: string }>;
export async function getPracticeAttempt(userId: string, topicId: string, create?: false): Promise<{ id: string } | null>;
export async function getPracticeAttempt(userId: string, topicId: string, create = false) {
  const existing = await db.one<{ id: string }>(
    "SELECT id FROM attempts WHERE userId = ? AND topicId = ? AND kind = 'PRACTICE' ORDER BY startedAt LIMIT 1",
    [userId, topicId],
  );
  if (existing || !create) return existing;
  const id = newId();
  await db.exec("INSERT INTO attempts (id, userId, topicId, kind) VALUES (?, ?, ?, 'PRACTICE')", [id, userId, topicId]);
  return { id };
}

/** Recomputes the cached counters on a practice attempt from its answers. */
export async function refreshPracticeTotals(attemptId: string) {
  await db.exec(
    `UPDATE attempts a
       JOIN (SELECT attemptId,
                    SUM(isCorrect = 1) AS correct,
                    SUM(isCorrect = 0) AS wrong,
                    COUNT(*) AS answered,
                    COALESCE(SUM(timeTakenSec), 0) AS secs
               FROM attempt_answers WHERE attemptId = ? GROUP BY attemptId) t ON t.attemptId = a.id
        SET a.correctCount = t.correct, a.wrongCount = t.wrong, a.score = t.correct,
            a.maxScore = t.answered, a.timeTakenSec = t.secs`,
    [attemptId],
  );
}
