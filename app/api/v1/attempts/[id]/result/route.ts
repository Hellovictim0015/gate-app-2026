import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, notFound } from "@/lib/api/http";
import { revealedMcq, revealedQuestion } from "@/lib/api/serializers";
import { round2 } from "@/lib/scoring";

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/attempts/[id]/result">) => {
  const user = await requireUser(req);
  const attempt = await db.attempt.findFirst({
    where: { id: (await ctx.params).id, userId: user.id },
    include: {
      paper: { include: { branch: true } },
      topic: true,
      answers: { include: { question: true, practiceMcq: true } },
    },
  });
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
    paper: attempt.paper
      ? { id: attempt.paper.id, branchCode: attempt.paper.branch.code, year: attempt.paper.year, session: attempt.paper.session }
      : null,
    topic: attempt.topic ? { id: attempt.topic.id, name: attempt.topic.name } : null,
  };

  if (attempt.kind === "PAPER") {
    const rows = attempt.answers
      .filter((a) => a.question)
      .sort((a, b) => a.question!.number - b.question!.number);

    const sections = (["GA", "CORE"] as const).map((section) => {
      const inSection = rows.filter((a) => a.question!.section === section);
      return {
        section,
        score: round2(inSection.reduce((s, a) => s + a.marksAwarded, 0)),
        maxScore: inSection.reduce((s, a) => s + a.question!.marks, 0),
        correct: inSection.filter((a) => a.isCorrect === true).length,
        wrong: inSection.filter((a) => a.isCorrect === false).length,
        skipped: inSection.filter((a) => a.isCorrect === null).length,
      };
    });

    return Response.json({
      attempt: summary,
      sections,
      questions: rows.map((a) => ({
        ...revealedQuestion(a.question!),
        yourAnswer: { selectedOptions: a.selectedOptions, natValue: a.natValue },
        isCorrect: a.isCorrect,
        marksAwarded: a.marksAwarded,
      })),
    });
  }

  return Response.json({
    attempt: summary,
    questions: attempt.answers
      .filter((a) => a.practiceMcq)
      .sort((a, b) => a.practiceMcq!.order - b.practiceMcq!.order)
      .map((a) => ({
        ...revealedMcq(a.practiceMcq!),
        yourAnswer: a.selectedOptions[0] ?? null,
        isCorrect: a.isCorrect,
      })),
  });
});
