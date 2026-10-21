/**
 * Creates a GATE 2027 prep course for every paper from the official syllabus:
 * General Aptitude first, then the paper's sections → subjects → topics.
 *   npm run db:courses
 * Courses are drafts (publish each from the admin when ready); their topics are published,
 * so publishing a course shows it in the app. Branches that already have a 2027 course are skipped.
 */
import { BRANCHES } from "./branch-list";
import { GA_TOPICS } from "./ga-topics";
import { connect, newId } from "./script-db";
import { EXAM_YEAR, insertSections, syllabus, type SyllabusSection } from "./syllabus";

// General Aptitude: common 15 marks of every paper.
const GA_SECTION: SyllabusSection = {
  name: "General Aptitude",
  subjects: [{ name: "General Aptitude", topics: GA_TOPICS.flatMap((g) => g.topics.map((t): [string, string] => [t, g.group])) }],
};

async function main() {
  const pool = connect();
  const [rows] = await pool.query("SELECT id, code, name FROM branches");
  const branches = new Map((rows as { id: string; code: string; name: string }[]).map((b) => [b.code, b]));

  let created = 0;
  let topicCount = 0;
  const skipped: string[] = [];
  for (const [code] of BRANCHES) {
    const sections = syllabus.papers[code];
    const branch = branches.get(code);
    if (!sections || !branch) continue; // TF has no 2027 paper
    const [existing] = await pool.query("SELECT id FROM courses WHERE branchId = ? AND examYear = ?", [branch.id, EXAM_YEAR]);
    if ((existing as unknown[]).length) {
      skipped.push(code);
      continue;
    }

    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();
      const courseId = newId();
      await conn.query("INSERT INTO courses SET ?", [
        { id: courseId, branchId: branch.id, examYear: EXAM_YEAR, title: `GATE ${EXAM_YEAR} ${branch.name}`, isPublished: false },
      ]);
      const n = await insertSections(conn, courseId, [GA_SECTION, ...sections], 1);
      await conn.commit();
      created++;
      topicCount += n.topics;
      console.log(`✓ ${code}: ${n.sections} sections, ${n.subjects} subjects, ${n.topics} topics`);
    } catch (e) {
      await conn.rollback();
      throw new Error(`${code}: ${(e as Error).message}`);
    } finally {
      conn.release();
    }
  }
  console.log(
    `\n${created} GATE ${EXAM_YEAR} courses created as drafts (${topicCount} topics)` +
      (skipped.length ? `; skipped ${skipped.join(", ")} (already had a ${EXAM_YEAR} course)` : ""),
  );
  await pool.end();
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
