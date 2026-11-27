import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle } from "@/lib/api/http";

type Attempt = {
  id: string;
  kind: "PAPER" | "MOCK";
  title: string | null;
  branchCode: string | null;
  paperYear: number | null;
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  timeTakenSec: number;
  submittedAt: Date;
};

const pct = (score: number, max: number) => (max > 0 ? (score * 100) / max : 0);
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const r1 = (n: number) => Math.round(n * 10) / 10;

// How the user is improving: trend of their test scores, best / average, change against the earlier tests and
// General Aptitude vs Core accuracy. Used by profile → Results.
export const GET = handle(async (req) => {
  const user = await requireUser(req);
  const attempts = await db.query<Attempt>(
    `SELECT a.id, a.kind, a.title, a.score, a.maxScore, a.correctCount, a.wrongCount, a.timeTakenSec, a.submittedAt,
            b.code AS branchCode, p.year AS paperYear
       FROM attempts a LEFT JOIN papers p ON p.id = a.paperId LEFT JOIN branches b ON b.id = p.branchId
      WHERE a.userId = ? AND a.status = 'SUBMITTED' AND a.kind IN ('PAPER','MOCK')
      ORDER BY a.submittedAt ASC, a.id ASC`,
    [user.id],
  );

  const percents = attempts.map((a) => pct(a.score, a.maxScore));
  const last3 = percents.slice(-3);
  const before = percents.slice(-6, -3);
  const sections = await db.query<{ section: string; got: number; total: number; correct: number; attempted: number }>(
    `SELECT q.section, SUM(aa.marksAwarded) AS got, SUM(q.marks) AS total,
            SUM(aa.isCorrect = 1) AS correct, SUM(aa.isCorrect IS NOT NULL) AS attempted
       FROM attempt_answers aa
       JOIN attempts a ON a.id = aa.attemptId
       JOIN questions q ON q.id = aa.questionId
      WHERE a.userId = ? AND a.status = 'SUBMITTED' AND a.kind IN ('PAPER','MOCK')
      GROUP BY q.section`,
    [user.id],
  );

  const correct = attempts.reduce((n, a) => n + a.correctCount, 0);
  const wrong = attempts.reduce((n, a) => n + a.wrongCount, 0);
  return Response.json({
    summary: {
      tests: attempts.length,
      papers: attempts.filter((a) => a.kind === "PAPER").length,
      mocks: attempts.filter((a) => a.kind === "MOCK").length,
      bestPercent: r1(percents.length ? Math.max(...percents) : 0),
      averagePercent: r1(avg(percents)),
      lastPercent: r1(percents.length ? percents[percents.length - 1] : 0),
      // Average of the latest 3 tests minus the 3 before them; null until there are enough tests to compare.
      improvement: before.length && last3.length ? r1(avg(last3) - avg(before)) : null,
      accuracy: correct + wrong > 0 ? r1((correct * 100) / (correct + wrong)) : 0,
      averageTimeMin: r1(avg(attempts.map((a) => a.timeTakenSec / 60))),
      sections: sections.map((s) => ({
        section: s.section,
        percent: r1(pct(s.got, s.total)),
        accuracy: s.attempted > 0 ? r1((s.correct * 100) / s.attempted) : 0,
      })),
    },
    // Oldest → newest, the last 12 tests: the points of the improvement chart.
    trend: attempts.slice(-12).map((a) => ({
      id: a.id,
      kind: a.kind,
      title: a.kind === "PAPER" ? `${a.branchCode ?? ""} ${a.paperYear ?? ""}`.trim() : (a.title ?? "Mock test"),
      percent: r1(pct(a.score, a.maxScore)),
      at: a.submittedAt,
    })),
  });
});
