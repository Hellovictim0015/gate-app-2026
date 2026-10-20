"use server";

import { refresh } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ActionError, type ActionState, runAction } from "@/lib/admin/action-state";
import { practiceMcqInput, questionInput } from "@/lib/validation/content";

// ───────────── PYQ questions ─────────────

/** Creates or replaces a question. `originalNumber` is set when editing, so a renumber can't overwrite another question. */
export async function saveQuestion(paperId: string, originalNumber: number | null, payload: unknown): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const q = questionInput.parse(payload);
    const paper = await db.paper.findUnique({ where: { id: paperId } });
    if (!paper) throw new ActionError("Paper not found");
    if (q.number > paper.totalQuestions) throw new ActionError(`This paper has ${paper.totalQuestions} questions`);
    if (q.topicId && !(await db.topic.findUnique({ where: { id: q.topicId } }))) throw new ActionError("Topic not found");

    if (originalNumber !== null && originalNumber !== q.number) {
      const taken = await db.question.findUnique({ where: { paperId_number: { paperId, number: q.number } } });
      if (taken) throw new ActionError(`Question ${q.number} already exists`);
      await db.question.update({ where: { paperId_number: { paperId, number: originalNumber } }, data: q });
    } else {
      await db.question.upsert({
        where: { paperId_number: { paperId, number: q.number } },
        create: { paperId, ...q },
        update: q,
      });
    }
    refresh();
    return `Question ${q.number} saved`;
  });
}

export async function deleteQuestion(fd: FormData) {
  await requireAdmin();
  await db.question.delete({ where: { id: z.string().parse(fd.get("id")) } });
  refresh();
}

// ───────────── Practice MCQs ─────────────

export async function savePracticeMcq(topicId: string, id: string | null, payload: unknown): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const m = practiceMcqInput.parse(payload);
    if (!(await db.topic.findUnique({ where: { id: topicId } }))) throw new ActionError("Topic not found");
    if (id) {
      await db.practiceMcq.update({ where: { id, topicId }, data: m });
    } else {
      const order = m.order || ((await db.practiceMcq.aggregate({ where: { topicId }, _max: { order: true } }))._max.order ?? 0) + 1;
      await db.practiceMcq.create({ data: { ...m, order, topicId } });
    }
    refresh();
    return id ? "MCQ saved" : "MCQ added";
  });
}

export async function deletePracticeMcq(fd: FormData) {
  await requireAdmin();
  await db.practiceMcq.delete({ where: { id: z.string().parse(fd.get("id")) } });
  refresh();
}
