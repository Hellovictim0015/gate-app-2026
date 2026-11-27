import { requireUser } from "@/lib/auth/app-auth";
import { requireBranchAccess } from "@/lib/payments/razorpay";
import { handle } from "@/lib/api/http";
import { loadMockTest, MOCK_TOTAL_MARKS, MOCK_QUESTION_COUNT } from "@/lib/mock/mock-tests";
import { publicQuestion } from "@/lib/api/serializers";

// Same shape as GET /papers/:id, so the app shows a mock like any other paper.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/mock-tests/[id]">) => {
  const user = await requireUser(req);
  const mock = await loadMockTest((await ctx.params).id);
  await requireBranchAccess(user.id, mock.branch.code);
  return Response.json({
    paper: {
      id: mock.id,
      branch: { code: mock.branch.code, name: mock.branch.name },
      year: 0,
      shift: "FULL",
      totalQuestions: MOCK_QUESTION_COUNT,
      totalMarks: MOCK_TOTAL_MARKS,
      durationMin: 180,
      title: mock.title,
      analysis: mock.analysis,
    },
    questions: mock.questions.map((q) => ({ ...publicQuestion(q), isBookmarked: false })),
  });
});
