import { requireUser } from "@/lib/auth/app-auth";
import { json, newId, transaction } from "@/lib/db";
import { requireBranchAccess } from "@/lib/payments/razorpay";
import { badRequest, handle, readJson } from "@/lib/api/http";
import { round2, scoreQuestion } from "@/lib/scoring";
import { submitPaperBody } from "@/lib/validation/api";
import { loadMockTest } from "@/lib/mock/mock-tests";

// Scores a full mock and saves it (kind MOCK, with every answer) so it shows up in the user's results.
export const POST = handle(async (req, ctx: RouteContext<"/api/v1/mock-tests/[id]/attempts">) => {
  const user = await requireUser(req);
  const mock = await loadMockTest((await ctx.params).id);
  await requireBranchAccess(user.id, mock.branch.code);
  const body = await readJson(req, submitPaperBody);

  const byNumber = new Map(mock.questions.map((q) => [q.number, q]));
  const given = new Map(body.answers.map((a) => [a.questionNumber, a]));
  for (const n of given.keys()) if (!byNumber.has(n)) throw badRequest(`Question ${n} is not in this mock`);

  const attemptId = newId();
  let score = 0;
  let maxScore = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let skippedCount = 0;
  const answers = mock.questions.map((q) => {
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
  const title = `${mock.branch.code} ${mock.title ?? "Mock test"}`.slice(0, 120);
  await transaction(async (tx) => {
    await tx.exec(
      `INSERT INTO attempts (id, userId, kind, status, mockTestId, title, score, maxScore, correctCount, wrongCount,
                             skippedCount, timeTakenSec, startedAt, submittedAt)
       VALUES (?, ?, 'MOCK', 'SUBMITTED', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [attemptId, user.id, mock.id, title, round2(score), maxScore, correctCount, wrongCount, skippedCount, body.timeTakenSec, startedAt, now],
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
