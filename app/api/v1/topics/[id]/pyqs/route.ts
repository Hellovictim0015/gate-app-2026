import type { PaperShift } from "@/lib/shifts";
import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Question } from "@/lib/db-types";
import { handle } from "@/lib/api/http";
import { getPublishedTopic } from "@/lib/api/published";
import { publicQuestion } from "@/lib/api/serializers";

type Row = Question & { paperYear: number; paperShift: PaperShift; branchCode: string };

// PYQs tagged with this topic, newest first. Answers via POST /papers/:paperId/questions/:number/check.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/pyqs">) => {
  await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);

  const questions = await db.query<Row>(
    `SELECT q.*, p.year AS paperYear, p.shift AS paperShift, b.code AS branchCode
       FROM questions q
       JOIN papers p ON p.id = q.paperId
       JOIN branches b ON b.id = p.branchId
      WHERE q.topicId = ? AND p.isPublished = 1 AND b.isActive = 1
      ORDER BY p.year DESC, q.number`,
    [topic.id],
  );

  return Response.json({
    topic: { id: topic.id, name: topic.name },
    questions: questions.map((q) => ({
      ...publicQuestion(q),
      paper: { id: q.paperId, branchCode: q.branchCode, year: q.paperYear, shift: q.paperShift },
    })),
  });
});
