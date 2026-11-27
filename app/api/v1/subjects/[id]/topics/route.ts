import { optionalUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import type { Topic } from "@/lib/db-types";
import { handle, notFound, readQuery } from "@/lib/api/http";
import { paginate, pagingQuery } from "@/lib/api/paging";

type TopicRow = Topic & { hasLesson: number; practiceCount: number; pyqCount: number };

export const GET = handle(async (req, ctx: RouteContext<"/api/v1/subjects/[id]/topics">) => {
  const user = await optionalUser(req);
  const subject = await db.one<{ id: string; name: string }>(
    `SELECT s.id, s.name FROM subjects s
       JOIN course_sections cs ON cs.id = s.sectionId
       JOIN courses c ON c.id = cs.courseId
      WHERE s.id = ? AND c.isPublished = 1`,
    [(await ctx.params).id],
  );
  if (!subject) throw notFound("Subject");

  const paging = readQuery(req, pagingQuery(50));
  const { items: topics, pageInfo } = paginate(await db.query<TopicRow>(
    `SELECT t.*,
            EXISTS (SELECT 1 FROM lessons l WHERE l.topicId = t.id) AS hasLesson,
            (SELECT COUNT(*) FROM practice_mcqs m WHERE m.topicId = t.id) AS practiceCount,
            (SELECT COUNT(*) FROM questions q WHERE q.topicId = t.id) AS pyqCount
       FROM topics t
      WHERE t.subjectId = ? AND t.isPublished = 1
      ORDER BY t.\`order\``,
    [subject.id],
  ), paging);

  // Practice progress per topic, from the user's practice attempts.
  const progress = topics.length && user
    ? await db.query<{ topicId: string; correctCount: number; wrongCount: number }>(
        "SELECT topicId, correctCount, wrongCount FROM attempts WHERE userId = ? AND kind = 'PRACTICE' AND topicId IN (?)",
        [user?.id, topics.map((t) => t.id)],
      )
    : [];
  const progressOf = new Map(progress.map((a) => [a.topicId, a]));

  return Response.json({
    subject: { id: subject.id, name: subject.name },
    pageInfo,
    topics: topics.map((t) => {
      const p = progressOf.get(t.id);
      return {
        id: t.id,
        name: t.name,
        group: t.group,
        order: t.order,
        hasLesson: t.hasLesson === 1,
        practiceCount: t.practiceCount,
        pyqCount: t.pyqCount,
        answeredCount: p ? p.correctCount + p.wrongCount : 0,
        correctCount: p?.correctCount ?? 0,
      };
    }),
  });
});
