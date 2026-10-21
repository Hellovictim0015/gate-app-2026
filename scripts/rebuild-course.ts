/**
 * Replaces the subject sections of a branch's GATE 2027 course with the current syllabus file,
 * keeping the General Aptitude section and its content.
 *   npm run db:rebuild-course -- ME
 * Refuses if the course is published or if any subject topic already has a lesson, practice MCQs
 * or linked PYQs, so nobody's work is lost.
 */
import { connect } from "./script-db";
import { EXAM_YEAR, insertSections, syllabus } from "./syllabus";

const GA = "General Aptitude";

async function main() {
  const code = (process.argv[2] ?? "").toUpperCase();
  const sections = syllabus.papers[code];
  if (!sections) throw new Error(`Usage: npm run db:rebuild-course -- <BRANCH CODE>  (no syllabus for "${code}")`);

  const pool = connect();
  const [courses] = await pool.query(
    "SELECT c.id, c.isPublished FROM courses c JOIN branches b ON b.id = c.branchId WHERE b.code = ? AND c.examYear = ?",
    [code, EXAM_YEAR],
  );
  const course = (courses as { id: string; isPublished: boolean }[])[0];
  if (!course) throw new Error(`${code} has no ${EXAM_YEAR} course. Run npm run db:courses first.`);
  if (course.isPublished) throw new Error(`${code} ${EXAM_YEAR} is published; unpublish it in the admin before rebuilding.`);

  const [used] = await pool.query(
    `SELECT COUNT(*) AS n FROM topics t
       JOIN subjects s ON s.id = t.subjectId JOIN course_sections cs ON cs.id = s.sectionId
      WHERE cs.courseId = ? AND cs.name <> ?
        AND (EXISTS (SELECT 1 FROM lessons l WHERE l.topicId = t.id)
          OR EXISTS (SELECT 1 FROM practice_mcqs m WHERE m.topicId = t.id)
          OR EXISTS (SELECT 1 FROM questions q WHERE q.topicId = t.id))`,
    [course.id, GA],
  );
  const n = (used as { n: number }[])[0].n;
  if (n > 0) throw new Error(`${n} subject topics in ${code} ${EXAM_YEAR} already have lessons, MCQs or PYQs. Not rebuilding.`);

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query("DELETE FROM course_sections WHERE courseId = ? AND name <> ?", [course.id, GA]);
    const counts = await insertSections(conn, course.id, sections, 2);
    await conn.commit();
    console.log(`✓ ${code} ${EXAM_YEAR} rebuilt: ${counts.sections} sections, ${counts.subjects} subjects, ${counts.topics} topics (General Aptitude kept)`);
  } catch (e) {
    await conn.rollback();
    throw e;
  } finally {
    conn.release();
    await pool.end();
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
