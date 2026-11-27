import type { PaperShift } from "@/lib/shifts";
import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Question } from "@/lib/db-types";
import { handle, readQuery } from "@/lib/api/http";
import { offsetOf, pageInfo, pagingQuery } from "@/lib/api/paging";
import { getPublishedTopic } from "@/lib/api/published";
import { publicQuestion } from "@/lib/api/serializers";
import { requireTopicAccess } from "@/lib/payments/razorpay";

type Row = Question & { paperYear: number; paperShift: PaperShift; branchCode: string };

// PYQs tagged with this topic, newest first. Answers via POST /papers/:paperId/questions/:number/check.
export const GET = handle(async (req, ctx: RouteContext<"/api/v1/topics/[id]/pyqs">) => {
  const user = await requireUser(req);
  const topic = await getPublishedTopic((await ctx.params).id);
  await requireTopicAccess(user.id, topic.id);

  const paging = readQuery(req, pagingQuery(30));
  const total =
    (
      await db.one<{ n: number }>(
        `SELECT COUNT(*) AS n FROM questions q JOIN papers p ON p.id = q.paperId JOIN branches b ON b.id = p.branchId
          WHERE q.topicId = ? AND p.isPublished = 1 AND b.isActive = 1`,
        [topic.id],
      )
    )?.n ?? 0;
  const questions = await db.query<Row>(
    `SELECT q.*, p.year AS paperYear, p.shift AS paperShift, b.code AS branchCode
       FROM questions q
       JOIN papers p ON p.id = q.paperId
       JOIN branches b ON b.id = p.branchId
      WHERE q.topicId = ? AND p.isPublished = 1 AND b.isActive = 1
      ORDER BY p.year DESC, q.number
      LIMIT ? OFFSET ?`,
    [topic.id, paging.limit, offsetOf(paging)],
  );

  return Response.json({
    topic: { id: topic.id, name: topic.name },
    pageInfo: pageInfo(paging, total),
    questions: questions.map((q) => ({
      ...publicQuestion(q),
      paper: { id: q.paperId, branchCode: q.branchCode, year: q.paperYear, shift: q.paperShift },
    })),
  });
});
