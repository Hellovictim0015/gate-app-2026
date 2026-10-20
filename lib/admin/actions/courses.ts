"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";
import { ActionError, type ActionState, bool, num, runAction, str } from "@/lib/admin/action-state";
import { lessonBlocks } from "@/lib/validation/content";

const id = z.string().min(1);
const name = z.string().trim().min(1, "Name is required").max(160);
const order = z.number().int().min(0).max(9999).default(0);

// ───────────── Courses ─────────────

const courseSchema = z.object({
  branchId: id,
  examYear: z.number().int().min(2000).max(2100),
  title: z.string().trim().min(2, "Title is required").max(120),
});

export async function saveCourse(_: ActionState, fd: FormData): Promise<ActionState> {
  let createdId = "";
  const result = await runAction(async () => {
    await requireAdmin();
    const data = courseSchema.parse({ branchId: str(fd, "branchId"), examYear: num(fd, "examYear"), title: str(fd, "title") });
    const courseId = str(fd, "id");
    if (courseId) {
      await db.course.update({ where: { id: courseId }, data });
      refresh();
      return "Course saved";
    }
    createdId = (await db.course.create({ data })).id;
  });
  if (result?.ok && createdId) redirect(`/admin/courses/${createdId}`);
  return result;
}

export async function toggleCoursePublish(fd: FormData) {
  await requireAdmin();
  const c = await db.course.findUniqueOrThrow({ where: { id: id.parse(fd.get("id")) } });
  await db.course.update({ where: { id: c.id }, data: { isPublished: !c.isPublished } });
  refresh();
}

export async function deleteCourse(fd: FormData) {
  await requireAdmin();
  await db.course.delete({ where: { id: id.parse(fd.get("id")) } });
  redirect("/admin/courses");
}

/** Copies sections, subjects and topics (not lessons or MCQs) into a new exam year. */
export async function cloneCourse(_: ActionState, fd: FormData): Promise<ActionState> {
  let newId = "";
  const result = await runAction(async () => {
    await requireAdmin();
    const src = await db.course.findUniqueOrThrow({
      where: { id: id.parse(fd.get("id")) },
      include: { sections: { include: { subjects: { include: { topics: true } } } } },
    });
    const examYear = z.number().int().min(2000).max(2100).parse(num(fd, "examYear"));
    if (await db.course.findUnique({ where: { branchId_examYear: { branchId: src.branchId, examYear } } })) {
      throw new ActionError(`A ${examYear} course already exists for this branch`);
    }
    const created = await db.course.create({
      data: {
        branchId: src.branchId,
        examYear,
        title: src.title.replace(String(src.examYear), String(examYear)),
        sections: {
          create: src.sections.map((s) => ({
            name: s.name,
            order: s.order,
            subjects: {
              create: s.subjects.map((sub) => ({
                name: sub.name,
                order: sub.order,
                topics: { create: sub.topics.map((t) => ({ name: t.name, group: t.group, order: t.order })) },
              })),
            },
          })),
        },
      },
    });
    newId = created.id;
  });
  if (result?.ok && newId) redirect(`/admin/courses/${newId}`);
  return result;
}

// ───────────── Sections / subjects / topics ─────────────

export async function saveSection(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const data = { name: name.parse(str(fd, "name")), order: order.parse(num(fd, "order")) };
    const sectionId = str(fd, "id");
    if (sectionId) await db.courseSection.update({ where: { id: sectionId }, data });
    else await db.courseSection.create({ data: { ...data, courseId: id.parse(str(fd, "courseId")) } });
    refresh();
    return sectionId ? "Section saved" : "Section added";
  });
}

export async function deleteSection(fd: FormData) {
  await requireAdmin();
  await db.courseSection.delete({ where: { id: id.parse(fd.get("id")) } });
  refresh();
}

export async function saveSubject(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const data = { name: name.parse(str(fd, "name")), order: order.parse(num(fd, "order")) };
    const subjectId = str(fd, "id");
    if (subjectId) await db.subject.update({ where: { id: subjectId }, data });
    else await db.subject.create({ data: { ...data, sectionId: id.parse(str(fd, "sectionId")) } });
    refresh();
    return subjectId ? "Subject saved" : "Subject added";
  });
}

export async function deleteSubject(fd: FormData) {
  await requireAdmin();
  await db.subject.delete({ where: { id: id.parse(fd.get("id")) } });
  refresh();
}

export async function saveTopic(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const data = {
      name: name.parse(str(fd, "name")),
      group: z.string().trim().max(80).optional().parse(str(fd, "group")) ?? null,
      order: order.parse(num(fd, "order")),
    };
    const topicId = str(fd, "id");
    if (topicId) {
      await db.topic.update({ where: { id: topicId }, data: { ...data, isPublished: bool(fd, "isPublished") } });
    } else {
      await db.topic.create({ data: { ...data, subjectId: id.parse(str(fd, "subjectId")) } });
    }
    refresh();
    return topicId ? "Topic saved" : "Topic added";
  });
}

export async function toggleTopicPublish(fd: FormData) {
  await requireAdmin();
  const t = await db.topic.findUniqueOrThrow({ where: { id: id.parse(fd.get("id")) } });
  await db.topic.update({ where: { id: t.id }, data: { isPublished: !t.isPublished } });
  refresh();
}

export async function deleteTopic(fd: FormData) {
  await requireAdmin();
  const t = await db.topic.delete({ where: { id: id.parse(fd.get("id")) }, include: { subject: { include: { section: true } } } });
  redirect(`/admin/courses/${t.subject.section.courseId}`);
}

// ───────────── Lessons ─────────────

export async function saveLesson(topicId: string, blocks: unknown): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const parsed = lessonBlocks.safeParse(blocks);
    if (!parsed.success) {
      // Point at the block: "3 · formula: expression is required"
      const i = parsed.error.issues[0];
      const idx = typeof i.path[0] === "number" ? i.path[0] : -1;
      throw new ActionError(idx >= 0 ? `Block ${idx + 1}: ${String(i.path.slice(1).join(".") || "block")} ${i.message}` : i.message);
    }
    await db.lesson.upsert({
      where: { topicId },
      create: { topicId, blocks: parsed.data },
      update: { blocks: parsed.data },
    });
    refresh();
    return "Lesson saved";
  });
}
