import { requireUser } from "@/lib/auth/app-auth";
import { requireBranchAccess } from "@/lib/payments/razorpay";
import { handle, notFound, readJson } from "@/lib/api/http";
import { scoreQuestion } from "@/lib/scoring";
import { checkAnswerBody } from "@/lib/validation/api";
import { loadMockTest } from "@/lib/mock/mock-tests";

// Practice-style check for one mock question. Nothing is stored.
export const POST = handle(async (req, ctx: RouteContext<"/api/v1/mock-tests/[id]/questions/[number]/check">) => {
  const user = await requireUser(req);
  const { id, number } = await ctx.params;
  const n = Number(number);
  const mock = await loadMockTest(id);
  await requireBranchAccess(user.id, mock.branch.code);
  const q = mock.questions.find((x) => x.number === n);
  if (!Number.isInteger(n) || !q) throw notFound("Question");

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
