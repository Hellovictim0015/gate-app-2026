import type { PaperShift } from "@/lib/shifts";
import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Attempt, AttemptAnswer, PracticeMcq, Question } from "@/lib/db-types";
import { handle, notFound } from "@/lib/api/http";
import { revealedMcq, revealedQuestion } from "@/lib/api/serializers";
import { round2 } from "@/lib/scoring";

type AttemptRow = Attempt & {
  paperYear: number | null;
  paperShift: PaperShift | null;
  branchCode: string | null;
  topicName: string | null;
};

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/attempts/[id]/result">) => {
  const user = await requireUser(req);
  const attempt = await db.one<AttemptRow>(
    `SELECT a.*, p.year AS paperYear, p.shift AS paperShift, b.code AS branchCode, t.name AS topicName
       FROM attempts a
       LEFT JOIN papers p ON p.id = a.paperId
       LEFT JOIN branches b ON b.id = p.branchId
       LEFT JOIN topics t ON t.id = a.topicId
      WHERE a.id = ? AND a.userId = ?`,
    [(await ctx.params).id, user.id],
  );
  if (!attempt) throw notFound("Attempt");

  const summary = {
    id: attempt.id,
    kind: attempt.kind,
    status: attempt.status,
    score: attempt.score,
    maxScore: attempt.maxScore,
    correctCount: attempt.correctCount,
    wrongCount: attempt.wrongCount,
    skippedCount: attempt.skippedCount,
    timeTakenSec: attempt.timeTakenSec,
    startedAt: attempt.startedAt,
    submittedAt: attempt.submittedAt,
    paper: attempt.paperId
      ? { id: attempt.paperId, branchCode: attempt.branchCode, year: attempt.paperYear, shift: attempt.paperShift }
      : null,
    topic: attempt.topicId ? { id: attempt.topicId, name: attempt.topicName } : null,
    title: attempt.title,
    mockTestId: attempt.mockTestId,
  };
  const answers = await db.query<AttemptAnswer>("SELECT * FROM attempt_answers WHERE attemptId = ?", [attempt.id]);

  if (attempt.kind === "PAPER" || attempt.kind === "MOCK") {
    // A paper attempt reads the paper's questions; a mock reads exactly the questions that were answered.
    const answeredIds = answers.map((a) => a.questionId).filter((id): id is string => !!id);
    const questions =
      attempt.kind === "PAPER"
        ? await db.query<Question>("SELECT * FROM questions WHERE paperId = ? ORDER BY number", [attempt.paperId])
        : answeredIds.length
          ? await db.query<Question>("SELECT * FROM questions WHERE id IN (?)", [answeredIds])
          : [];
    if (attempt.kind === "MOCK") {
      // Keep the order the mock had (GA first, then Core), the order the answer rows were written in.
      const pos = new Map(answeredIds.map((id, i) => [id, i]));
      questions.sort((x, y) => (pos.get(x.id) ?? 0) - (pos.get(y.id) ?? 0));
    }
    const answerOf = new Map(answers.map((a) => [a.questionId, a]));
    const rows = questions.filter((q) => answerOf.has(q.id)).map((q) => ({ q, a: answerOf.get(q.id)! }));

    const sections = (["GA", "CORE"] as const).map((section) => {
      const inSection = rows.filter((r) => r.q.section === section);
      return {
        section,
        score: round2(inSection.reduce((s, r) => s + r.a.marksAwarded, 0)),
        maxScore: inSection.reduce((s, r) => s + r.q.marks, 0),
        correct: inSection.filter((r) => r.a.isCorrect === true).length,
        wrong: inSection.filter((r) => r.a.isCorrect === false).length,
        skipped: inSection.filter((r) => r.a.isCorrect === null).length,
      };
    });

    return Response.json({
      attempt: summary,
      sections,
      questions: rows.map(({ q, a }) => ({
        ...revealedQuestion(q),
        yourAnswer: { selectedOptions: a.selectedOptions, natValue: a.natValue },
        isCorrect: a.isCorrect,
        marksAwarded: a.marksAwarded,
      })),
    });
  }

  const mcqIds = answers.map((a) => a.practiceMcqId).filter((id): id is string => !!id);
  const mcqs = mcqIds.length
    ? await db.query<PracticeMcq>("SELECT * FROM practice_mcqs WHERE id IN (?) ORDER BY `order`", [mcqIds])
    : [];
  const answerOf = new Map(answers.map((a) => [a.practiceMcqId, a]));
  return Response.json({
    attempt: summary,
    questions: mcqs.map((m) => ({
      ...revealedMcq(m),
      yourAnswer: answerOf.get(m.id)?.selectedOptions[0] ?? null,
      isCorrect: answerOf.get(m.id)?.isCorrect ?? null,
    })),
  });
});
