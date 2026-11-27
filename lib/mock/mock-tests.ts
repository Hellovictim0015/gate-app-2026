import { randomBytes } from "node:crypto";
import { db, json } from "@/lib/db";
import type { Question } from "@/lib/db-types";
import { getActiveBranch } from "@/lib/api/published";
import { badRequest, notFound } from "@/lib/api/http";
import { offsetOf, pageInfo, type Paging } from "@/lib/api/paging";
import { MOCK_QUESTION_COUNT, pickQuestions, type PoolRow } from "./pick";
import { analyzePool, applySubjectWeights, describeMock, type SubjectDef, type TaggedCandidate } from "./analysis";

export { MOCK_QUESTION_COUNT, MOCK_TOTAL_MARKS } from "./pick";

// Clusters are expensive to build (pairwise comparison), so they are kept per branch for an hour.
const CACHE_MS = 60 * 60 * 1000;
const cache = new Map<string, { at: number; candidates: TaggedCandidate[]; subjects: SubjectDef[] }>();

async function loadCandidates(branchId: string, code: string): Promise<{ candidates: TaggedCandidate[]; subjects: SubjectDef[] }> {
  const hit = cache.get(code);
  if (hit && Date.now() - hit.at < CACHE_MS) return hit;

  const rows = await db.query<PoolRow>(
    `SELECT q.id, q.text, q.section, q.type, q.marks, p.year
       FROM questions q JOIN papers p ON p.id = q.paperId
      WHERE p.branchId = ? AND p.isPublished = 1
        AND IF(q.type = 'NAT', q.natMin IS NOT NULL, JSON_LENGTH(q.correctOptions) > 0)`,
    [branchId],
  );
  const subRows = await db.query<{ sid: string; sname: string; tid: string | null; tname: string | null }>(
    `SELECT s.id sid, s.name sname, t.id tid, t.name tname
       FROM courses c JOIN course_sections cs ON cs.courseId = c.id JOIN subjects s ON s.sectionId = cs.id
       LEFT JOIN topics t ON t.subjectId = s.id
      WHERE c.branchId = ? ORDER BY s.\`order\`, t.\`order\``,
    [branchId],
  );
  const subjectMap = new Map<string, SubjectDef>();
  for (const r of subRows) {
    const s = subjectMap.get(r.sid) ?? { id: r.sid, name: r.sname, topics: [] };
    if (r.tid && r.tname) s.topics.push({ id: r.tid, name: r.tname });
    subjectMap.set(r.sid, s);
  }
  const subjects = [...subjectMap.values()];
  // Weighted by repeats, recency and how many PYQ marks the question's subject carries.
  const { candidates, subjectWeight } = analyzePool(rows, subjects);
  const entry = { at: Date.now(), candidates: applySubjectWeights(candidates, subjectWeight), subjects };
  cache.set(code, entry);
  return entry;
}

/** Creates and stores a new mock test for a branch. Every call builds a different set. */
export async function createMockTest(branchCode: string): Promise<{ id: string; branchCode: string }> {
  const branch = await getActiveBranch(branchCode);
  const { candidates, subjects } = await loadCandidates(branch.id, branch.code);
  let picked: TaggedCandidate[];
  try {
    picked = pickQuestions(candidates) as TaggedCandidate[];
  } catch (e) {
    throw badRequest(e instanceof Error ? e.message : "Not enough PYQ questions for a mock yet");
  }
  if (picked.length !== MOCK_QUESTION_COUNT) throw badRequest("Not enough PYQ questions for a mock yet");

  const id = `mock_${randomBytes(16).toString("hex")}`;
  await db.exec("INSERT INTO mock_tests (id, branchId, title, questionIds, analysis) VALUES (?, ?, ?, ?, ?)", [
    id,
    branch.id,
    "Practice Mock",
    json(picked.map((c) => c.id)),
    json(describeMock(picked, candidates, subjects)),
  ]);
  return { id, branchCode: branch.code };
}

export type LoadedMock = {
  id: string;
  title: string | null;
  analysis: unknown;
  branch: { id: string; code: string; name: string };
  /** Questions in paper order; `number` is the position in this mock (1–65). */
  questions: (Question & { number: number })[];
};

/** Loads a mock with its questions. Positions are renumbered 1…N so the app sees a normal paper. */
export async function loadMockTest(id: string): Promise<LoadedMock> {
  const row = await db.one<{ id: string; questionIds: string[]; branchId: string; title: string | null; analysis: unknown }>(
    "SELECT id, questionIds, branchId, title, analysis FROM mock_tests WHERE id = ?",
    [id],
  );
  if (!row) throw notFound("Mock test");
  const branch = await db.one<{ id: string; code: string; name: string }>(
    "SELECT id, code, name FROM branches WHERE id = ?",
    [row.branchId],
  );
  if (!branch) throw notFound("Mock test");

  const ids = row.questionIds;
  const rows = ids.length ? await db.query<Question>("SELECT * FROM questions WHERE id IN (?)", [ids]) : [];
  const byId = new Map(rows.map((q) => [q.id, q]));
  const questions = ids.map((qid, i) => {
    const q = byId.get(qid);
    if (!q) throw notFound("Question");
    return { ...q, number: i + 1 };
  });
  return { id: row.id, title: row.title, analysis: row.analysis, branch, questions };
}

/** Stored mocks of a branch (newest first) with their short analysis, and the branch's PYQ pattern analysis. */
export async function listMockTests(branchCode: string, paging: Paging) {
  const branch = await getActiveBranch(branchCode);
  const [mocks, count, pattern] = await Promise.all([
    db.query<{ id: string; title: string | null; analysis: unknown; createdAt: Date }>(
      `SELECT id, title, analysis, createdAt FROM mock_tests WHERE branchId = ? AND title <> 'Practice Mock'
        ORDER BY createdAt DESC, id LIMIT ? OFFSET ?`,
      [branch.id, paging.limit, offsetOf(paging)],
    ),
    db.one<{ n: number }>("SELECT COUNT(*) AS n FROM mock_tests WHERE branchId = ? AND title <> 'Practice Mock'", [branch.id]),
    // The branch pattern is only sent with the first page.
    paging.page === 1 ? db.one<{ data: unknown }>("SELECT data FROM pyq_analysis WHERE branchId = ?", [branch.id]) : Promise.resolve(null),
  ]);
  return { branchCode: branch.code, pattern: pattern?.data ?? null, mocks, pageInfo: pageInfo(paging, count?.n ?? 0) };
}
