import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Question } from "@/lib/db-types";
import { requireBranchAccess } from "@/lib/payments/razorpay";
import { handle, notFound, readJson } from "@/lib/api/http";
import { getPublishedPaper } from "@/lib/api/published";
import { scoreQuestion } from "@/lib/scoring";
import { checkAnswerBody } from "@/lib/validation/api";

// Practice mode: check one answer and reveal that question's answer + solution. Nothing is stored.
export const POST = handle(async (req, ctx: RouteContext<"/api/v1/papers/[id]/questions/[number]/check">) => {
  const user = await requireUser(req);
  const { id, number } = await ctx.params;
  const paper = await getPublishedPaper(id);
  await requireBranchAccess(user.id, paper.branchCode);
  const n = Number(number);
  if (!Number.isInteger(n)) throw notFound("Question");

  const q = await db.one<Question>("SELECT * FROM questions WHERE paperId = ? AND number = ?", [paper.id, n]);
  if (!q) throw notFound("Question");

  const body = await readJson(req, checkAnswerBody);
  const { isCorrect, marksAwarded } = scoreQuestion(q, body);

  return Response.json({
    questionId: q.id,
    isCorrect,
    marksAwarded,
    correctOptions: q.correctOptions,
    natMin: q.natMin,
    natMax: q.natMax,
    solution: q.solution,
  });
});
