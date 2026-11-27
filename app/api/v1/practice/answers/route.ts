import { requireUser } from "@/lib/auth/app-auth";
import { db, json, newId } from "@/lib/db";
import type { PracticeMcq } from "@/lib/db-types";
import { handle, notFound, readJson } from "@/lib/api/http";
import { getPracticeAttempt, refreshPracticeTotals } from "@/lib/api/practice";
import { getPublishedTopic } from "@/lib/api/published";
import { practiceAnswerBody } from "@/lib/validation/api";
import { requireTopicAccess } from "@/lib/payments/razorpay";

// Records (or replaces) the user's answer to one practice MCQ and reveals the answer.
export const POST = handle(async (req) => {
  const user = await requireUser(req);
  const body = await readJson(req, practiceAnswerBody);

  const mcq = await db.one<PracticeMcq>("SELECT * FROM practice_mcqs WHERE id = ?", [body.mcqId]);
  if (!mcq) throw notFound("Practice question");
  await getPublishedTopic(mcq.topicId);
  await requireTopicAccess(user.id, mcq.topicId);

  const attempt = await getPracticeAttempt(user.id, mcq.topicId, true);
  const isCorrect = body.selectedOption === mcq.correctOption;
  // One row per (attempt, MCQ): answering again overwrites the earlier answer.
  await db.exec(
    `INSERT INTO attempt_answers (id, attemptId, practiceMcqId, selectedOptions, isCorrect, marksAwarded, timeTakenSec, answeredAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON DUPLICATE KEY UPDATE selectedOptions = VALUES(selectedOptions), isCorrect = VALUES(isCorrect),
       marksAwarded = VALUES(marksAwarded), timeTakenSec = VALUES(timeTakenSec), answeredAt = VALUES(answeredAt)`,
    [newId(), attempt.id, mcq.id, json([body.selectedOption]), isCorrect, isCorrect ? 1 : 0, body.timeTakenSec ?? null, new Date()],
  );
  await refreshPracticeTotals(attempt.id);

  return Response.json({
    attemptId: attempt.id,
    mcqId: mcq.id,
    selectedOption: body.selectedOption,
    isCorrect,
    correctOption: mcq.correctOption,
    explanation: mcq.explanation,
  });
});
