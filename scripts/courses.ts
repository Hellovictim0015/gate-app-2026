/**
 * Creates a GATE 2027 prep course for every paper from the official syllabus:
 * General Aptitude first, then the paper's sections → subjects → topics.
 *   npm run db:courses
 * Courses are drafts (publish each from the admin when ready); their topics are published,
 * so publishing a course shows it in the app. Branches that already have a 2027 course are skipped.
 */
import fs from "node:fs";
import path from "node:path";
import type { PoolConnection } from "mysql2/promise";
import { BRANCHES } from "./branch-list";
import { GA_TOPICS } from "./ga-topics";
import { connect, newId } from "./script-db";

const EXAM_YEAR = 2027;

type Topic = string | [name: string, group: string];
type Syllabus = { papers: Record<string, { name: string; subjects: { name: string; topics: Topic[] }[] }[]> };

const syllabus: Syllabus = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "db", "data", "gate2027-syllabus.json"), "utf8"),
);

async function insertMany(conn: PoolConnection, table: string, columns: string[], rows: unknown[][]) {
  if (!rows.length) return;
  const cols = columns.map((c) => `\`${c}\``).join(", ");
  for (let i = 0; i < rows.length; i += 500) {
    await conn.query(`INSERT INTO ${table} (${cols}) VALUES ?`, [rows.slice(i, i + 500)]);
  }
}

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

      const sectionRows: unknown[][] = [];
      const subjectRows: unknown[][] = [];
      const topicRows: unknown[][] = [];
      const addSection = (name: string, order: number) => {
        const id = newId();
        sectionRows.push([id, courseId, name, order]);
        return id;
      };
      const addSubject = (sectionId: string, name: string, order: number) => {
        const id = newId();
        subjectRows.push([id, sectionId, name, order]);
        return id;
      };
      const addTopic = (subjectId: string, name: string, group: string | null, order: number) =>
        topicRows.push([newId(), subjectId, name, group, order, true]);

      // General Aptitude: common 15 marks of every paper.
      const ga = addSubject(addSection("General Aptitude", 1), "General Aptitude", 1);
      let n = 0;
      for (const g of GA_TOPICS) for (const t of g.topics) addTopic(ga, t, g.group, ++n);

      sections.forEach((section, si) => {
        const sectionId = addSection(section.name, si + 2);
        section.subjects.forEach((subject, ji) => {
          const subjectId = addSubject(sectionId, subject.name, ji + 1);
          subject.topics.forEach((t, ti) => {
            const [name, group] = typeof t === "string" ? [t, null] : t;
            addTopic(subjectId, name, group, ti + 1);
          });
        });
      });

      await insertMany(conn, "course_sections", ["id", "courseId", "name", "order"], sectionRows);
      await insertMany(conn, "subjects", ["id", "sectionId", "name", "order"], subjectRows);
      await insertMany(conn, "topics", ["id", "subjectId", "name", "group", "order", "isPublished"], topicRows);
      await conn.commit();
      created++;
      topicCount += topicRows.length;
      console.log(`✓ ${code}: ${sectionRows.length} sections, ${subjectRows.length} subjects, ${topicRows.length} topics`);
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
