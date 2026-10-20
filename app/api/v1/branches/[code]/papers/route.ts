import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";
import { getActiveBranch } from "@/lib/api/published";

const YEARS_SHOWN = 10;

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/branches/[code]/papers">) => {
  const user = await requireUser(req);
  const branch = await getActiveBranch((await ctx.params).code);

  const papers = await db.paper.findMany({
    where: { branchId: branch.id, isPublished: true },
    orderBy: [{ year: "desc" }, { session: "asc" }],
    include: { _count: { select: { questions: true } } },
  });
  const years = [...new Set(papers.map((p) => p.year))].slice(0, YEARS_SHOWN);
  const shown = papers.filter((p) => years.includes(p.year));

  // Latest submitted attempt per paper so the list can show "Scored 54/100".
  const attempts = await db.attempt.findMany({
    where: { userId: user.id, kind: "PAPER", status: "SUBMITTED", paperId: { in: shown.map((p) => p.id) } },
    orderBy: { submittedAt: "desc" },
    select: { id: true, paperId: true, score: true, maxScore: true, submittedAt: true },
  });
  const lastAttempt = new Map<string, (typeof attempts)[number]>();
  for (const a of attempts) if (a.paperId && !lastAttempt.has(a.paperId)) lastAttempt.set(a.paperId, a);

  return Response.json({
    branch: { code: branch.code, name: branch.name },
    papers: shown.map((p, i) => {
      const a = lastAttempt.get(p.id);
      return {
        id: p.id,
        year: p.year,
        session: p.session,
        isLatest: i === 0,
        totalQuestions: p.totalQuestions,
        totalMarks: p.totalMarks,
        durationMin: p.durationMin,
        availableQuestions: p._count.questions,
        lastAttempt: a ? { id: a.id, score: a.score, maxScore: a.maxScore, submittedAt: a.submittedAt } : null,
      };
    }),
  });
});
