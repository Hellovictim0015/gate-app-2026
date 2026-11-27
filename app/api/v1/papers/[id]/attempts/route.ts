import { requireUser } from "@/lib/auth/app-auth";
import { db, json, newId, transaction } from "@/lib/db";
import type { Question } from "@/lib/db-types";
import { requireBranchAccess } from "@/lib/payments/razorpay";
import { badRequest, handle, readJson } from "@/lib/api/http";
import { getPublishedPaper } from "@/lib/api/published";
import { round2, scoreQuestion } from "@/lib/scoring";
import { submitPaperBody } from "@/lib/validation/api";

// Submits a full-paper attempt. Scoring happens here; the client never sends marks.
export const POST = handle(async (req, ctx: RouteContext<"/api/v1/papers/[id]/attempts">) => {
  const user = await requireUser(req);
  const paper = await getPublishedPaper((await ctx.params).id);
  await requireBranchAccess(user.id, paper.branchCode);
  const body = await readJson(req, submitPaperBody);

  const questions = await db.query<Question>("SELECT * FROM questions WHERE paperId = ? ORDER BY number", [paper.id]);
  if (questions.length === 0) throw badRequest("This paper has no questions yet");

  const byNumber = new Map(questions.map((q) => [q.number, q]));
  const given = new Map(body.answers.map((a) => [a.questionNumber, a]));
  for (const n of given.keys()) if (!byNumber.has(n)) throw badRequest(`Question ${n} is not in this paper`);

  const attemptId = newId();
  let score = 0;
  let maxScore = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;
  const answers = questions.map((q) => {
    const a = given.get(q.number);
    const r = scoreQuestion(q, a ?? {});
    maxScore += q.marks;
    score += r.marksAwarded;
    if (r.isCorrect === null) skippedCount++;
    else if (r.isCorrect) correctCount++;
    else wrongCount++;
    return [
      newId(),
      attemptId,
      q.id,
      json(q.type === "NAT" ? [] : [...new Set(a?.selectedOptions ?? [])].sort()),
      q.type === "NAT" ? (a?.natValue ?? null) : null,
      r.isCorrect,
      round2(r.marksAwarded),
      a?.timeTakenSec ?? null,
    ];
  });

  const now = new Date();
  const startedAt = new Date(now.getTime() - body.timeTakenSec * 1000);
  await transaction(async (tx) => {
    await tx.exec(
      `INSERT INTO attempts (id, userId, kind, status, paperId, score, maxScore, correctCount, wrongCount,
                             skippedCount, timeTakenSec, startedAt, submittedAt)
       VALUES (?, ?, 'PAPER', 'SUBMITTED', ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [attemptId, user.id, paper.id, round2(score), maxScore, correctCount, wrongCount, skippedCount, body.timeTakenSec, startedAt, now],
    );
    await tx.exec(
      `INSERT INTO attempt_answers (id, attemptId, questionId, selectedOptions, natValue, isCorrect, marksAwarded, timeTakenSec)
       VALUES ?`,
      [answers],
    );
  });

  return Response.json(
    {
      attempt: {
        id: attemptId,
        score: round2(score),
        maxScore,
        correctCount,
        wrongCount,
        skippedCount,
        timeTakenSec: body.timeTakenSec,
        submittedAt: now,
      },
    },
    { status: 201 },
  );
});
