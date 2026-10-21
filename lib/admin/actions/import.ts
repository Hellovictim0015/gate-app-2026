"use server";

import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db, newId, transaction } from "@/lib/db";
import type { Paper } from "@/lib/db-types";
import { mcqColumns, questionColumns } from "@/lib/admin/columns";
import { MAX_ROWS, parseRows, validatePractice, validateQuestions, type RowError, type TopicLookup } from "@/lib/admin/import";

const request = z.object({
  kind: z.enum(["questions", "practice"]),
  targetId: z.string().min(1, "Choose where to import into"),
  format: z.enum(["csv", "json"]),
  content: z.string().min(1, "The file is empty"),
  skipInvalid: z.boolean().default(false),
});
export type ImportRequest = z.input<typeof request>;

export type ImportResult = {
  ok: boolean;
  /** Fatal problem (bad file, missing target). Row problems go in `errors`. */
  message?: string;
  total: number;
  validCount: number;
  errors: RowError[];
  /** Preview: what would happen. Commit: what happened. */
  created: number;
  updated: number;
  committed: boolean;
};

const fail = (message: string): ImportResult => ({ ok: false, message, total: 0, validCount: 0, errors: [], created: 0, updated: 0, committed: false });

async function topicLookup(branchId: string): Promise<TopicLookup> {
  const topics = await db.query<{ id: string; name: string }>(
    `SELECT t.id, t.name FROM topics t
       JOIN subjects s ON s.id = t.subjectId
       JOIN course_sections cs ON cs.id = s.sectionId
       JOIN courses c ON c.id = cs.courseId
      WHERE c.branchId = ?`,
    [branchId],
  );
  const byName = new Map<string, string[]>();
  for (const t of topics) byName.set(t.name.toLowerCase(), [...(byName.get(t.name.toLowerCase()) ?? []), t.id]);
  return { byId: new Map(topics.map((t) => [t.id, t.name])), byName };
}

/** Validates the file. With commit=true, also writes valid rows (all-or-nothing unless skipInvalid). */
async function run(input: ImportRequest, commit: boolean): Promise<ImportResult> {
  await requireAdmin();
  const parsedReq = request.safeParse(input);
  if (!parsedReq.success) return fail(parsedReq.error.issues[0].message);
  const { kind, targetId, format, content, skipInvalid } = parsedReq.data;

  const { rows, error } = parseRows(content, format);
  if (error) return fail(error);
  if (rows.length === 0) return fail("No rows found. Is the header row present?");
  if (rows.length > MAX_ROWS) return fail(`Too many rows (${rows.length}). Split the file into parts of ${MAX_ROWS}.`);

  if (kind === "questions") {
    const paper = await db.one<Paper>("SELECT * FROM papers WHERE id = ?", [targetId]);
    if (!paper) return fail("Paper not found");
    const numbers = await db.query<{ number: number }>("SELECT number FROM questions WHERE paperId = ?", [paper.id]);
    const { valid, errors } = validateQuestions(rows, paper.totalQuestions, await topicLookup(paper.branchId));
    const existing = new Set(numbers.map((q) => q.number));
    const updated = valid.filter((v) => existing.has(v.data.number)).length;
    const result: ImportResult = {
      ok: errors.length === 0,
      total: rows.length,
      validCount: valid.length,
      errors,
      created: valid.length - updated,
      updated,
      committed: false,
    };
    if (!commit) return result;
    if (errors.length && !skipInvalid) return { ...result, message: "Fix the errors or choose to skip invalid rows" };
    if (valid.length === 0) return { ...result, ok: false, message: "No valid rows to import" };

    // All rows or none.
    await transaction(async (tx) => {
      for (const { data } of valid) {
        const cols = questionColumns(data);
        await tx.exec("INSERT INTO questions SET ? ON DUPLICATE KEY UPDATE ?", [{ id: newId(), paperId: paper.id, ...cols }, cols]);
      }
    });
    return { ...result, ok: true, committed: true };
  }

  const topic = await db.one<{ id: string }>("SELECT id FROM topics WHERE id = ?", [targetId]);
  if (!topic) return fail("Topic not found");
  const { valid, errors } = validatePractice(rows);
  const result: ImportResult = {
    ok: errors.length === 0,
    total: rows.length,
    validCount: valid.length,
    errors,
    created: valid.length,
    updated: 0,
    committed: false,
  };
  if (!commit) return result;
  if (errors.length && !skipInvalid) return { ...result, message: "Fix the errors or choose to skip invalid rows" };
  if (valid.length === 0) return { ...result, ok: false, message: "No valid rows to import" };

  // Rows without an order go after the topic's current last MCQ, in file order.
  const last = await db.one<{ max: number | null }>("SELECT MAX(`order`) AS max FROM practice_mcqs WHERE topicId = ?", [topic.id]);
  let next = (last?.max ?? 0) + 1;
  await transaction(async (tx) => {
    for (const { data } of valid) {
      await tx.exec("INSERT INTO practice_mcqs SET ?", [
        { id: newId(), topicId: topic.id, ...mcqColumns(data), order: data.order || next++ },
      ]);
    }
  });
  return { ...result, ok: true, committed: true };
}

export async function previewImport(input: ImportRequest) {
  return run(input, false);
}

export async function commitImport(input: ImportRequest) {
  return run(input, true);
}
