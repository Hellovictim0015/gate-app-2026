import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { badRequest, handle, readJson } from "@/lib/api/http";
import { getPublishedPaper } from "@/lib/api/published";
import { round2, scoreQuestion } from "@/lib/scoring";
import { submitPaperBody } from "@/lib/validation/api";

// Submits a full-paper attempt. Scoring happens here; the client never sends marks.
export const POST = handle(async (req, ctx: RouteContext<"/api/v1/papers/[id]/attempts">) => {
  const user = await requireUser(req);
  const paper = await getPublishedPaper((await ctx.params).id);
  const body = await readJson(req, submitPaperBody);

  const questions = await db.question.findMany({ where: { paperId: paper.id }, orderBy: { number: "asc" } });
  if (questions.length === 0) throw badRequest("This paper has no questions yet");

  const byNumber = new Map(questions.map((q) => [q.number, q]));
  const given = new Map(body.answers.map((a) => [a.questionNumber, a]));
  for (const n of given.keys()) if (!byNumber.has(n)) throw badRequest(`Question ${n} is not in this paper`);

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
    return {
      questionId: q.id,
      selectedOptions: q.type === "NAT" ? [] : [...new Set(a?.selectedOptions ?? [])].sort(),
      natValue: q.type === "NAT" ? (a?.natValue ?? null) : null,
      isCorrect: r.isCorrect,
      marksAwarded: round2(r.marksAwarded),
      timeTakenSec: a?.timeTakenSec,
    };
  });

  const now = new Date();
  const attempt = await db.attempt.create({
    data: {
      userId: user.id,
      kind: "PAPER",
      status: "SUBMITTED",
      paperId: paper.id,
      score: round2(score),
      maxScore,
      correctCount,
      wrongCount,
      skippedCount,
      timeTakenSec: body.timeTakenSec,
      startedAt: new Date(now.getTime() - body.timeTakenSec * 1000),
      submittedAt: now,
      answers: { create: answers },
    },
  });

  return Response.json(
    {
      attempt: {
        id: attempt.id,
        score: attempt.score,
        maxScore: attempt.maxScore,
        correctCount,
        wrongCount,
        skippedCount,
        timeTakenSec: attempt.timeTakenSec,
        submittedAt: attempt.submittedAt,
      },
    },
    { status: 201 },
  );
});
