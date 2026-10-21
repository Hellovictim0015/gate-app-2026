// GATE 2027 syllabus (db/data/gate2027-syllabus.json) and how it becomes course rows.
// Shared by `npm run db:courses` and `npm run db:rebuild-course`.
import fs from "node:fs";
import path from "node:path";
import type { PoolConnection } from "mysql2/promise";
import { newId } from "./script-db";

export const EXAM_YEAR = 2027;

type Topic = string | [name: string, group: string];
export type SyllabusSection = { name: string; subjects: { name: string; topics: Topic[] }[] };

export const syllabus: { papers: Record<string, SyllabusSection[]> } = JSON.parse(
  fs.readFileSync(path.join(process.cwd(), "db", "data", "gate2027-syllabus.json"), "utf8"),
);

async function insertMany(conn: PoolConnection, table: string, columns: string[], rows: unknown[][]) {
  if (!rows.length) return;
  const cols = columns.map((c) => `\`${c}\``).join(", ");
  for (let i = 0; i < rows.length; i += 500) {
    await conn.query(`INSERT INTO ${table} (${cols}) VALUES ?`, [rows.slice(i, i + 500)]);
  }
}

/**
 * Inserts sections → subjects → topics into a course, numbering sections from `firstOrder`.
 * Topics are published, so they show in the app as soon as the course is. Returns row counts.
 */
export async function insertSections(conn: PoolConnection, courseId: string, sections: SyllabusSection[], firstOrder: number) {
  const sectionRows: unknown[][] = [];
  const subjectRows: unknown[][] = [];
  const topicRows: unknown[][] = [];
  sections.forEach((section, si) => {
    const sectionId = newId();
    sectionRows.push([sectionId, courseId, section.name, firstOrder + si]);
    section.subjects.forEach((subject, ji) => {
      const subjectId = newId();
      subjectRows.push([subjectId, sectionId, subject.name, ji + 1]);
      subject.topics.forEach((t, ti) => {
        const [name, group] = typeof t === "string" ? [t, null] : t;
        topicRows.push([newId(), subjectId, name, group, ti + 1, true]);
      });
    });
  });
  await insertMany(conn, "course_sections", ["id", "courseId", "name", "order"], sectionRows);
  await insertMany(conn, "subjects", ["id", "sectionId", "name", "order"], subjectRows);
  await insertMany(conn, "topics", ["id", "subjectId", "name", "group", "order", "isPublished"], topicRows);
  return { sections: sectionRows.length, subjects: subjectRows.length, topics: topicRows.length };
}
