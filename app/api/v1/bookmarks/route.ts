import { requireUser } from "@/lib/auth/app-auth";
import { db, newId } from "@/lib/db";
import type { Bookmark, PracticeMcq, Question } from "@/lib/db-types";
import { handle, notFound, readJson, readQuery } from "@/lib/api/http";
import { revealedMcq, revealedQuestion } from "@/lib/api/serializers";
import { bookmarkListQuery, bookmarkTarget, deleteBookmarkQuery } from "@/lib/validation/api";

export const GET = handle(async (req) => {
  const user = await requireUser(req);
  const { type, cursor, limit } = readQuery(req, bookmarkListQuery);

  // Keyset pagination: newest first, cursor = id of the last item already shown.
  const after = cursor
    ? await db.one<{ createdAt: Date; id: string }>("SELECT createdAt, id FROM bookmarks WHERE id = ? AND userId = ?", [
        cursor,
        user.id,
      ])
    : null;
  const rows = await db.query<Bookmark>(
    `SELECT * FROM bookmarks
      WHERE userId = ?
        ${type === "question" ? "AND questionId IS NOT NULL" : type === "practice" ? "AND practiceMcqId IS NOT NULL" : ""}
        ${after ? "AND (createdAt < ? OR (createdAt = ? AND id < ?))" : ""}
      ORDER BY createdAt DESC, id DESC
      LIMIT ?`,
    [user.id, ...(after ? [after.createdAt, after.createdAt, after.id] : []), limit + 1],
  );
  const page = rows.slice(0, limit);

  const qIds = page.map((b) => b.questionId).filter((x): x is string => !!x);
  const mIds = page.map((b) => b.practiceMcqId).filter((x): x is string => !!x);
  const [questions, mcqs] = await Promise.all([
    qIds.length
      ? db.query<Question & { paperYear: number; branchCode: string }>(
          `SELECT q.*, p.year AS paperYear, b.code AS branchCode
             FROM questions q JOIN papers p ON p.id = q.paperId JOIN branches b ON b.id = p.branchId
            WHERE q.id IN (?)`,
          [qIds],
        )
      : Promise.resolve([]),
    mIds.length
      ? db.query<PracticeMcq & { topicName: string }>(
          "SELECT m.*, t.name AS topicName FROM practice_mcqs m JOIN topics t ON t.id = m.topicId WHERE m.id IN (?)",
          [mIds],
        )
      : Promise.resolve([]),
  ]);
  const qOf = new Map(questions.map((q) => [q.id, q]));
  const mOf = new Map(mcqs.map((m) => [m.id, m]));

  return Response.json({
    items: page.map((b) => {
      const q = b.questionId ? qOf.get(b.questionId) : undefined;
      const m = b.practiceMcqId ? mOf.get(b.practiceMcqId) : undefined;
      return {
        id: b.id,
        createdAt: b.createdAt,
        type: b.questionId ? "question" : "practice",
        question: q
          ? { ...revealedQuestion(q), paper: { id: q.paperId, branchCode: q.branchCode, year: q.paperYear } }
          : null,
        practiceMcq: m ? { ...revealedMcq(m), topic: { id: m.topicId, name: m.topicName } } : null,
      };
    }),
    nextCursor: rows.length > limit ? page[page.length - 1].id : null,
  });
});

// Idempotent: bookmarking the same item twice returns the existing bookmark.
export const POST = handle(async (req) => {
  const user = await requireUser(req);
  const target = await readJson(req, bookmarkTarget);

  if (target.questionId) {
    const q = await db.one<{ id: string }>(
      "SELECT q.id FROM questions q JOIN papers p ON p.id = q.paperId WHERE q.id = ? AND p.isPublished = 1",
      [target.questionId],
    );
    if (!q) throw notFound("Question");
    await db.exec("INSERT IGNORE INTO bookmarks (id, userId, questionId) VALUES (?, ?, ?)", [newId(), user.id, q.id]);
    const b = await db.one<Bookmark>("SELECT * FROM bookmarks WHERE userId = ? AND questionId = ?", [user.id, q.id]);
    return Response.json({ bookmark: { id: b!.id, questionId: b!.questionId } }, { status: 201 });
  }

  const m = await db.one<{ id: string }>(
    "SELECT m.id FROM practice_mcqs m JOIN topics t ON t.id = m.topicId WHERE m.id = ? AND t.isPublished = 1",
    [target.practiceMcqId],
  );
  if (!m) throw notFound("Practice question");
  await db.exec("INSERT IGNORE INTO bookmarks (id, userId, practiceMcqId) VALUES (?, ?, ?)", [newId(), user.id, m.id]);
  const b = await db.one<Bookmark>("SELECT * FROM bookmarks WHERE userId = ? AND practiceMcqId = ?", [user.id, m.id]);
  return Response.json({ bookmark: { id: b!.id, practiceMcqId: b!.practiceMcqId } }, { status: 201 });
});

// DELETE /bookmarks?id=… | ?questionId=… | ?practiceMcqId=…
export const DELETE = handle(async (req) => {
  const user = await requireUser(req);
  const q = readQuery(req, deleteBookmarkQuery);
  const [column, value] = q.id ? ["id", q.id] : q.questionId ? ["questionId", q.questionId] : ["practiceMcqId", q.practiceMcqId];
  const res = await db.exec(`DELETE FROM bookmarks WHERE userId = ? AND ${column} = ?`, [user.id, value]);
  if (res.affectedRows === 0) throw notFound("Bookmark");
  return new Response(null, { status: 204 });
});
