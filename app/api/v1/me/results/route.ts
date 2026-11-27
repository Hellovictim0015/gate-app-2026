import { z } from "zod";
import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, readQuery } from "@/lib/api/http";
import { offsetOf, pageInfo, pagingQuery } from "@/lib/api/paging";
import { SHIFT_NAMES, type PaperShift } from "@/lib/shifts";

const query = pagingQuery(20).extend({ kind: z.enum(["all", "paper", "mock"]).default("all") });

type Row = {
  id: string;
  kind: "PAPER" | "MOCK";
  title: string | null;
  branchCode: string | null;
  paperYear: number | null;
  paperShift: PaperShift | null;
  score: number;
  maxScore: number;
  correctCount: number;
  wrongCount: number;
  skippedCount: number;
  timeTakenSec: number;
  submittedAt: Date;
};

// Every full test the user has submitted (papers and mocks), newest first: profile → Results.
export const GET = handle(async (req) => {
  const user = await requireUser(req);
  const { page, limit, kind } = readQuery(req, query);
  const paging = { page, limit };
  const kinds = kind === "paper" ? "'PAPER'" : kind === "mock" ? "'MOCK'" : "'PAPER','MOCK'";

  const [rows, total] = await Promise.all([
    db.query<Row>(
      `SELECT a.id, a.kind, a.title, a.score, a.maxScore, a.correctCount, a.wrongCount, a.skippedCount, a.timeTakenSec,
              a.submittedAt, b.code AS branchCode, p.year AS paperYear, p.shift AS paperShift
         FROM attempts a
         LEFT JOIN papers p ON p.id = a.paperId
         LEFT JOIN branches b ON b.id = p.branchId
        WHERE a.userId = ? AND a.status = 'SUBMITTED' AND a.kind IN (${kinds})
        ORDER BY a.submittedAt DESC, a.id DESC LIMIT ? OFFSET ?`,
      [user.id, limit, offsetOf(paging)],
    ),
    db.one<{ n: number }>(`SELECT COUNT(*) AS n FROM attempts WHERE userId = ? AND status = 'SUBMITTED' AND kind IN (${kinds})`, [user.id]),
  ]);

  return Response.json({
    results: rows.map((r) => {
      const attempted = r.correctCount + r.wrongCount;
      return {
        id: r.id,
        kind: r.kind,
        title:
          r.kind === "PAPER"
            ? `${r.branchCode ?? ""} ${r.paperYear ?? ""}${r.paperShift && r.paperShift !== "FULL" ? ` · ${SHIFT_NAMES[r.paperShift]}` : ""}`.trim()
            : (r.title ?? "Mock test"),
        score: r.score,
        maxScore: r.maxScore,
        percent: r.maxScore > 0 ? Math.round((r.score * 1000) / r.maxScore) / 10 : 0,
        correctCount: r.correctCount,
        wrongCount: r.wrongCount,
        skippedCount: r.skippedCount,
        accuracy: attempted > 0 ? Math.round((r.correctCount * 1000) / attempted) / 10 : 0,
        timeTakenSec: r.timeTakenSec,
        submittedAt: r.submittedAt,
      };
    }),
    pageInfo: pageInfo(paging, total?.n ?? 0),
  });
});
