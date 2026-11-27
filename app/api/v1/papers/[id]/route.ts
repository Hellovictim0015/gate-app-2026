import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Question } from "@/lib/db-types";
import { requireBranchAccess } from "@/lib/payments/razorpay";
import { handle } from "@/lib/api/http";
import { getPublishedPaper } from "@/lib/api/published";
import { publicQuestion } from "@/lib/api/serializers";

// Answers are never included here. In practice mode the app reveals one question at a time
// with POST /papers/:id/questions/:number/check; after a full attempt, GET /attempts/:id/result.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/papers/[id]">) => {
  const user = await requireUser(req);
  const paper = await getPublishedPaper((await ctx.params).id);
  await requireBranchAccess(user.id, paper.branchCode);

  const [questions, bookmarks] = await Promise.all([
    db.query<Question>("SELECT * FROM questions WHERE paperId = ? ORDER BY number", [paper.id]),
    db.query<{ questionId: string }>(
      `SELECT b.questionId FROM bookmarks b JOIN questions q ON q.id = b.questionId
        WHERE b.userId = ? AND q.paperId = ?`,
      [user.id, paper.id],
    ),
  ]);
  const saved = new Set(bookmarks.map((b) => b.questionId));

  return Response.json({
    paper: {
      id: paper.id,
      branch: { code: paper.branchCode, name: paper.branchName },
      year: paper.year,
      shift: paper.shift,
      totalQuestions: paper.totalQuestions,
      totalMarks: paper.totalMarks,
      durationMin: paper.durationMin,
    },
    questions: questions.map((q) => ({ ...publicQuestion(q), isBookmarked: saved.has(q.id) })),
  });
});
