import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, notFound, readJson, readQuery } from "@/lib/api/http";
import { revealedMcq, revealedQuestion } from "@/lib/api/serializers";
import { bookmarkListQuery, bookmarkTarget, deleteBookmarkQuery } from "@/lib/validation/api";

export const GET = handle(async (req) => {
  const user = await requireUser(req);
  const { type, cursor, limit } = readQuery(req, bookmarkListQuery);

  const rows = await db.bookmark.findMany({
    where: {
      userId: user.id,
      ...(type === "question" && { questionId: { not: null } }),
      ...(type === "practice" && { practiceMcqId: { not: null } }),
    },
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: limit + 1,
    ...(cursor && { cursor: { id: cursor }, skip: 1 }),
    include: {
      question: { include: { paper: { include: { branch: true } } } },
      practiceMcq: { include: { topic: true } },
    },
  });
  const page = rows.slice(0, limit);

  return Response.json({
    items: page.map((b) => ({
      id: b.id,
      createdAt: b.createdAt,
      type: b.questionId ? "question" : "practice",
      question: b.question
        ? {
            ...revealedQuestion(b.question),
            paper: { id: b.question.paper.id, branchCode: b.question.paper.branch.code, year: b.question.paper.year },
          }
        : null,
      practiceMcq: b.practiceMcq
        ? { ...revealedMcq(b.practiceMcq), topic: { id: b.practiceMcq.topic.id, name: b.practiceMcq.topic.name } }
        : null,
    })),
    nextCursor: rows.length > limit ? page[page.length - 1].id : null,
  });
});

// Idempotent: bookmarking the same item twice returns the existing bookmark.
export const POST = handle(async (req) => {
  const user = await requireUser(req);
  const target = await readJson(req, bookmarkTarget);

  if (target.questionId) {
    const q = await db.question.findFirst({ where: { id: target.questionId, paper: { isPublished: true } } });
    if (!q) throw notFound("Question");
    const b = await db.bookmark.upsert({
      where: { userId_questionId: { userId: user.id, questionId: q.id } },
      create: { userId: user.id, questionId: q.id },
      update: {},
    });
    return Response.json({ bookmark: { id: b.id, questionId: b.questionId } }, { status: 201 });
  }

  const m = await db.practiceMcq.findFirst({ where: { id: target.practiceMcqId, topic: { isPublished: true } } });
  if (!m) throw notFound("Practice question");
  const b = await db.bookmark.upsert({
    where: { userId_practiceMcqId: { userId: user.id, practiceMcqId: m.id } },
    create: { userId: user.id, practiceMcqId: m.id },
    update: {},
  });
  return Response.json({ bookmark: { id: b.id, practiceMcqId: b.practiceMcqId } }, { status: 201 });
});

// DELETE /bookmarks?id=… | ?questionId=… | ?practiceMcqId=…
export const DELETE = handle(async (req) => {
  const user = await requireUser(req);
  const q = readQuery(req, deleteBookmarkQuery);
  const { count } = await db.bookmark.deleteMany({
    where: {
      userId: user.id,
      ...(q.id && { id: q.id }),
      ...(q.questionId && { questionId: q.questionId }),
      ...(q.practiceMcqId && { practiceMcqId: q.practiceMcqId }),
    },
  });
  if (count === 0) throw notFound("Bookmark");
  return new Response(null, { status: 204 });
});
