"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db, newId } from "@/lib/db";
import type { Paper } from "@/lib/db-types";
import { ActionError, type ActionState, bool, num, runAction, str } from "@/lib/admin/action-state";
import { PAPER_SHIFTS, SHIFT_NAMES } from "@/lib/shifts";

// ───────────── Branches ─────────────

const branchSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2,4}$/, "2–4 letters, e.g. ME"),
  name: z.string().trim().min(2, "Name is required").max(80),
  order: z.number().int().min(0).max(999).default(0),
  isActive: z.boolean(),
});

export async function saveBranch(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const data = branchSchema.parse({
      code: str(fd, "code"),
      name: str(fd, "name"),
      order: num(fd, "order"),
      isActive: bool(fd, "isActive"),
    });
    const id = str(fd, "id");
    if (id) await db.exec("UPDATE branches SET ? WHERE id = ?", [data, id]);
    else await db.exec("INSERT INTO branches SET ?", [{ id: newId(), ...data }]);
    refresh();
    return id ? "Branch saved" : `Branch ${data.code} added`;
  });
}

export async function toggleBranch(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  await db.exec("UPDATE branches SET isActive = NOT isActive WHERE id = ?", [id]);
  refresh();
}

export async function deleteBranch(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  // Cascades to the branch's papers and courses; the confirm dialog lists how many.
  await db.exec("DELETE FROM branches WHERE id = ?", [id]);
  refresh();
}

// ───────────── Papers ─────────────

const paperSchema = z.object({
  branchId: z.string().min(1, "Choose a branch"),
  year: z.number().int().min(1990, "Year looks wrong").max(2100, "Year looks wrong"),
  shift: z.enum(PAPER_SHIFTS, { message: "Choose a shift" }),
  totalQuestions: z.number().int().min(1).max(200).default(65),
  totalMarks: z.number().int().min(1).max(1000).default(100),
  durationMin: z.number().int().min(1).max(600).default(180),
});

const readPaper = (fd: FormData) =>
  paperSchema.parse({
    branchId: str(fd, "branchId"),
    year: num(fd, "year"),
    shift: str(fd, "shift") || "FULL",
    totalQuestions: num(fd, "totalQuestions"),
    totalMarks: num(fd, "totalMarks"),
    durationMin: num(fd, "durationMin"),
  });

/**
 * A branch's year has either one single-shift paper, or a morning and an afternoon paper.
 * `exceptId` is the paper being edited.
 */
async function checkShift(data: z.infer<typeof paperSchema>, exceptId = "") {
  const others = await db.query<Pick<Paper, "shift">>(
    "SELECT shift FROM papers WHERE branchId = ? AND year = ? AND id <> ?",
    [data.branchId, data.year, exceptId],
  );
  if (others.some((p) => p.shift === data.shift)) {
    throw new ActionError(
      data.shift === "FULL" ? `${data.year} already has a paper` : `${data.year} already has a ${SHIFT_NAMES[data.shift].toLowerCase()} paper`,
    );
  }
  if (data.shift === "FULL" && others.length) {
    throw new ActionError(`${data.year} has morning/afternoon papers. Pick Morning or Afternoon`);
  }
  if (data.shift !== "FULL" && others.some((p) => p.shift === "FULL")) {
    throw new ActionError(`${data.year} has a single-shift paper. Edit it to Morning or Afternoon first`);
  }
}

export async function createPaper(_: ActionState, fd: FormData): Promise<ActionState> {
  let id = "";
  const result = await runAction(async () => {
    await requireAdmin();
    const data = readPaper(fd);
    await checkShift(data);
    id = newId();
    await db.exec("INSERT INTO papers SET ?", [{ id, ...data }]);
  });
  if (result?.ok) redirect(`/admin/papers/${id}`);
  return result;
}

export async function updatePaper(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const id = z.string().min(1).parse(fd.get("id"));
    const data = readPaper(fd);
    await checkShift(data, id);
    await db.exec("UPDATE papers SET ? WHERE id = ?", [data, id]);
    refresh();
    return "Paper saved";
  });
}

export async function togglePaperPublish(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  // Papers imported from PDFs arrive without an answer key; never publish one while any answer is missing.
  await db.exec(
    `UPDATE papers SET isPublished = NOT isPublished
      WHERE id = ? AND (isPublished = 1 OR NOT EXISTS (
        SELECT 1 FROM questions q WHERE q.paperId = papers.id
           AND IF(q.type = 'NAT', q.natMin IS NULL, JSON_LENGTH(q.correctOptions) = 0)))`,
    [id],
  );
  refresh();
}

export async function deletePaper(fd: FormData) {
  await requireAdmin();
  await db.exec("DELETE FROM papers WHERE id = ?", [String(fd.get("id"))]);
  redirect("/admin/papers");
}
