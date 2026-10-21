"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db, newId } from "@/lib/db";
import type { Paper } from "@/lib/db-types";
import { ActionError, type ActionState, runAction } from "@/lib/admin/action-state";
import { mcqColumns, questionColumns } from "@/lib/admin/columns";
import { practiceMcqInput, questionInput } from "@/lib/validation/content";

async function topicExists(id: string) {
  return !!(await db.one("SELECT id FROM topics WHERE id = ?", [id]));
}

// ───────────── PYQ questions ─────────────

/** Creates or replaces a question. `originalNumber` is set when editing, so a renumber can't overwrite another question. */
export async function saveQuestion(paperId: string, originalNumber: number | null, payload: unknown): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const q = questionInput.parse(payload);
    const paper = await db.one<Paper>("SELECT * FROM papers WHERE id = ?", [paperId]);
    if (!paper) throw new ActionError("Paper not found");
    if (q.number > paper.totalQuestions) throw new ActionError(`This paper has ${paper.totalQuestions} questions`);
    if (q.topicId && !(await topicExists(q.topicId))) throw new ActionError("Topic not found");
    const cols = questionColumns(q);

    if (originalNumber !== null && originalNumber !== q.number) {
      const taken = await db.one("SELECT id FROM questions WHERE paperId = ? AND number = ?", [paperId, q.number]);
      if (taken) throw new ActionError(`Question ${q.number} already exists`);
      await db.exec("UPDATE questions SET ? WHERE paperId = ? AND number = ?", [cols, paperId, originalNumber]);
    } else {
      // Insert, or replace the question already at this number.
      await db.exec("INSERT INTO questions SET ? ON DUPLICATE KEY UPDATE ?", [{ id: newId(), paperId, ...cols }, cols]);
    }
    refresh();
    return `Question ${q.number} saved`;
  });
}

export async function deleteQuestion(fd: FormData) {
  await requireAdmin();
  await db.exec("DELETE FROM questions WHERE id = ?", [z.string().parse(fd.get("id"))]);
  refresh();
}

// ───────────── Practice MCQs ─────────────

export async function savePracticeMcq(topicId: string, id: string | null, payload: unknown): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const m = practiceMcqInput.parse(payload);
    if (!(await topicExists(topicId))) throw new ActionError("Topic not found");
    if (id) {
      const res = await db.exec("UPDATE practice_mcqs SET ? WHERE id = ? AND topicId = ?", [mcqColumns(m), id, topicId]);
      if (res.affectedRows === 0) throw new ActionError("It was deleted in the meantime");
    } else {
      // Blank position = after the topic's last MCQ.
      const last = await db.one<{ max: number | null }>("SELECT MAX(`order`) AS max FROM practice_mcqs WHERE topicId = ?", [
        topicId,
      ]);
      const order = m.order || (last?.max ?? 0) + 1;
      await db.exec("INSERT INTO practice_mcqs SET ?", [{ id: newId(), topicId, ...mcqColumns(m), order }]);
    }
    refresh();
    return id ? "MCQ saved" : "MCQ added";
  });
}

export async function deletePracticeMcq(fd: FormData) {
  await requireAdmin();
  await db.exec("DELETE FROM practice_mcqs WHERE id = ?", [z.string().parse(fd.get("id"))]);
  refresh();
}
