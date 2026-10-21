import "server-only";
import { db } from "@/lib/db";
import type { Branch, Paper, Topic } from "@/lib/db-types";
import { notFound } from "./http";

// What the app may see: published papers on active branches, published topics in published courses.

export type PaperWithBranch = Paper & { branchCode: string; branchName: string };

export async function getPublishedPaper(id: string): Promise<PaperWithBranch> {
  const paper = await db.one<PaperWithBranch>(
    `SELECT p.*, b.code AS branchCode, b.name AS branchName
       FROM papers p JOIN branches b ON b.id = p.branchId
      WHERE p.id = ? AND p.isPublished = 1 AND b.isActive = 1`,
    [id],
  );
  if (!paper) throw notFound("Paper");
  return paper;
}

export type TopicWithSubject = Topic & { subjectName: string };

export async function getPublishedTopic(id: string): Promise<TopicWithSubject> {
  const topic = await db.one<TopicWithSubject>(
    `SELECT t.*, s.name AS subjectName
       FROM topics t
       JOIN subjects s ON s.id = t.subjectId
       JOIN course_sections cs ON cs.id = s.sectionId
       JOIN courses c ON c.id = cs.courseId
      WHERE t.id = ? AND t.isPublished = 1 AND c.isPublished = 1`,
    [id],
  );
  if (!topic) throw notFound("Topic");
  return topic;
}

export async function getActiveBranch(code: string): Promise<Branch> {
  const branch = await db.one<Branch>("SELECT * FROM branches WHERE code = ? AND isActive = 1", [code.toUpperCase()]);
  if (!branch) throw notFound("Branch");
  return branch;
}
