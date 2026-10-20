import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, notFound, readJson } from "@/lib/api/http";
import { getPracticeAttempt, refreshPracticeTotals } from "@/lib/api/practice";
import { getPublishedTopic } from "@/lib/api/published";
import { practiceAnswerBody } from "@/lib/validation/api";

// Records (or replaces) the user's answer to one practice MCQ and reveals the answer.
export const POST = handle(async (req) => {
  const user = await requireUser(req);
  const body = await readJson(req, practiceAnswerBody);

  const mcq = await db.practiceMcq.findUnique({ where: { id: body.mcqId } });
  if (!mcq) throw notFound("Practice question");
  await getPublishedTopic(mcq.topicId);

  const attempt = await getPracticeAttempt(user.id, mcq.topicId, true);
  const isCorrect = body.selectedOption === mcq.correctOption;
  const data = {
    selectedOptions: [body.selectedOption],
    isCorrect,
    marksAwarded: isCorrect ? 1 : 0,
    timeTakenSec: body.timeTakenSec,
    answeredAt: new Date(),
  };
  await db.attemptAnswer.upsert({
    where: { attemptId_practiceMcqId: { attemptId: attempt.id, practiceMcqId: mcq.id } },
    create: { attemptId: attempt.id, practiceMcqId: mcq.id, ...data },
    update: data,
  });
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
