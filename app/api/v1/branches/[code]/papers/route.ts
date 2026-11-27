import { optionalUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Paper } from "@/lib/db-types";
import { handle, readQuery } from "@/lib/api/http";
import { paginate, pagingQuery } from "@/lib/api/paging";
import { getActiveBranch } from "@/lib/api/published";

const YEARS_SHOWN = 10;

type PaperRow = Paper & { availableQuestions: number };
type LastAttemptRow = { id: string; paperId: string; score: number; maxScore: number; submittedAt: Date | null };

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/branches/[code]/papers">) => {
  const user = await optionalUser(req);
  const branch = await getActiveBranch((await ctx.params).code);

  const papers = await db.query<PaperRow>(
    `SELECT p.*, (SELECT COUNT(*) FROM questions q WHERE q.paperId = p.id) AS availableQuestions
       FROM papers p
      WHERE p.branchId = ? AND p.isPublished = 1
      ORDER BY p.year DESC, p.shift`,
    [branch.id],
  );
  const paging = readQuery(req, pagingQuery(50));
  const years = [...new Set(papers.map((p) => p.year))].slice(0, YEARS_SHOWN);
  const { items: shown, pageInfo } = paginate(papers.filter((p) => years.includes(p.year)), paging);

  // Latest submitted attempt per paper so the list can show "Scored 54/100".
  const attempts = shown.length && user
    ? await db.query<LastAttemptRow>(
        `SELECT id, paperId, score, maxScore, submittedAt FROM attempts
          WHERE userId = ? AND kind = 'PAPER' AND status = 'SUBMITTED' AND paperId IN (?)
          ORDER BY submittedAt DESC`,
        [user?.id, shown.map((p) => p.id)],
      )
    : [];
  const lastAttempt = new Map<string, LastAttemptRow>();
  for (const a of attempts) if (!lastAttempt.has(a.paperId)) lastAttempt.set(a.paperId, a);

  return Response.json({
    branch: { code: branch.code, name: branch.name },
    papers: shown.map((p) => {
      const a = lastAttempt.get(p.id);
      return {
        id: p.id,
        year: p.year,
        shift: p.shift,
        isLatest: p.year === papers[0].year, // both shifts of the newest year
        totalQuestions: p.totalQuestions,
        totalMarks: p.totalMarks,
        durationMin: p.durationMin,
        availableQuestions: p.availableQuestions,
        lastAttempt: a ? { id: a.id, score: a.score, maxScore: a.maxScore, submittedAt: a.submittedAt } : null,
      };
    }),
    pageInfo,
  });
});
