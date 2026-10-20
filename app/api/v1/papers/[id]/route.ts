import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";
import { getPublishedPaper } from "@/lib/api/published";
import { publicQuestion } from "@/lib/api/serializers";

// Answers are never included here. In practice mode the app reveals one question at a time
// with POST /papers/:id/questions/:number/check; after a full attempt, GET /attempts/:id/result.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/papers/[id]">) => {
  const user = await requireUser(req);
  const paper = await getPublishedPaper((await ctx.params).id);

  const [questions, bookmarks] = await Promise.all([
    db.question.findMany({ where: { paperId: paper.id }, orderBy: { number: "asc" } }),
    db.bookmark.findMany({
      where: { userId: user.id, question: { paperId: paper.id } },
      select: { questionId: true },
    }),
  ]);
  const saved = new Set(bookmarks.map((b) => b.questionId));

  return Response.json({
    paper: {
      id: paper.id,
      branch: { code: paper.branch.code, name: paper.branch.name },
      year: paper.year,
      session: paper.session,
      totalQuestions: paper.totalQuestions,
      totalMarks: paper.totalMarks,
      durationMin: paper.durationMin,
    },
    questions: questions.map((q) => ({ ...publicQuestion(q), isBookmarked: saved.has(q.id) })),
  });
});
