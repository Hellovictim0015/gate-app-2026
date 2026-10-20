"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ActionError, type ActionState, bool, num, runAction, str } from "@/lib/admin/action-state";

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
    if (id) await db.branch.update({ where: { id }, data });
    else await db.branch.create({ data });
    refresh();
    return id ? "Branch saved" : `Branch ${data.code} added`;
  });
}

export async function toggleBranch(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  const b = await db.branch.findUniqueOrThrow({ where: { id } });
  await db.branch.update({ where: { id }, data: { isActive: !b.isActive } });
  refresh();
}

export async function deleteBranch(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  const used = await db.branch.findUniqueOrThrow({
    where: { id },
    include: { _count: { select: { papers: true, courses: true } } },
  });
  // Deleting would cascade to papers and courses; make the admin remove those first.
  if (used._count.papers || used._count.courses) return;
  await db.branch.delete({ where: { id } });
  refresh();
}

// ───────────── Papers ─────────────

const paperSchema = z.object({
  branchId: z.string().min(1, "Choose a branch"),
  year: z.number().int().min(1990, "Year looks wrong").max(2100, "Year looks wrong"),
  session: z.number().int().min(1).max(9).default(1),
  totalQuestions: z.number().int().min(1).max(200).default(65),
  totalMarks: z.number().int().min(1).max(1000).default(100),
  durationMin: z.number().int().min(1).max(600).default(180),
});

const readPaper = (fd: FormData) =>
  paperSchema.parse({
    branchId: str(fd, "branchId"),
    year: num(fd, "year"),
    session: num(fd, "session"),
    totalQuestions: num(fd, "totalQuestions"),
    totalMarks: num(fd, "totalMarks"),
    durationMin: num(fd, "durationMin"),
  });

export async function createPaper(_: ActionState, fd: FormData): Promise<ActionState> {
  let id = "";
  const result = await runAction(async () => {
    await requireAdmin();
    const data = readPaper(fd);
    const exists = await db.paper.findUnique({
      where: { branchId_year_session: { branchId: data.branchId, year: data.year, session: data.session } },
    });
    if (exists) throw new ActionError("That paper already exists");
    id = (await db.paper.create({ data })).id;
  });
  if (result?.ok) redirect(`/admin/papers/${id}`);
  return result;
}

export async function updatePaper(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const id = z.string().min(1).parse(fd.get("id"));
    await db.paper.update({ where: { id }, data: readPaper(fd) });
    refresh();
    return "Paper saved";
  });
}

export async function togglePaperPublish(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  const p = await db.paper.findUniqueOrThrow({ where: { id } });
  await db.paper.update({ where: { id }, data: { isPublished: !p.isPublished } });
  refresh();
}

export async function deletePaper(fd: FormData) {
  await requireAdmin();
  await db.paper.delete({ where: { id: String(fd.get("id")) } });
  redirect("/admin/papers");
}
