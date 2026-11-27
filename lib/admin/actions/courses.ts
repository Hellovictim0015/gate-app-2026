"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db, json, newId, transaction } from "@/lib/db";
import type { Course, CourseSection, Subject, Topic } from "@/lib/db-types";
import { ActionError, type ActionState, bool, num, runAction, str } from "@/lib/admin/action-state";
import { lessonBlocks } from "@/lib/validation/content";
import { toPaise } from "@/lib/payments/money";

const id = z.string().min(1);
const name = z.string().trim().min(1, "Name is required").max(160);
const order = z.number().int().min(0).max(9999).default(0);

// ───────────── Courses ─────────────

const courseSchema = z.object({
  branchId: id,
  examYear: z.number().int().min(2000).max(2100),
  title: z.string().trim().min(2, "Title is required").max(120),
  price: z.number().min(0, "Price cannot be negative").max(1_000_000, "Price is too high").optional(),
});

export async function saveCourse(_: ActionState, fd: FormData): Promise<ActionState> {
  let createdId = "";
  const result = await runAction(async () => {
    await requireAdmin();
    const parsed = courseSchema.parse({ branchId: str(fd, "branchId"), examYear: num(fd, "examYear"), title: str(fd, "title"), price: num(fd, "price") });
    const { price, ...rest } = parsed;
    const data = price === undefined ? rest : { ...rest, price: toPaise(price) };
    const courseId = str(fd, "id");
    if (courseId) {
      await db.exec("UPDATE courses SET ? WHERE id = ?", [data, courseId]);
      refresh();
      return "Course saved";
    }
    createdId = newId();
    await db.exec("INSERT INTO courses SET ?", [{ id: createdId, ...data }]);
  });
  if (result?.ok && createdId) redirect(`/admin/courses/${createdId}`);
  return result;
}

export async function toggleCoursePublish(fd: FormData) {
  await requireAdmin();
  await db.exec("UPDATE courses SET isPublished = NOT isPublished WHERE id = ?", [id.parse(fd.get("id"))]);
  refresh();
}

export async function deleteCourse(fd: FormData) {
  await requireAdmin();
  await db.exec("DELETE FROM courses WHERE id = ?", [id.parse(fd.get("id"))]);
  redirect("/admin/courses");
}

/** Copies sections, subjects and topics (not lessons or MCQs) into a new exam year. */
export async function cloneCourse(_: ActionState, fd: FormData): Promise<ActionState> {
  let createdId = "";
  const result = await runAction(async () => {
    await requireAdmin();
    const src = await db.one<Course>("SELECT * FROM courses WHERE id = ?", [id.parse(fd.get("id"))]);
    if (!src) throw new ActionError("Course not found");
    const examYear = z.number().int().min(2000).max(2100).parse(num(fd, "examYear"));
    if (await db.one("SELECT id FROM courses WHERE branchId = ? AND examYear = ?", [src.branchId, examYear])) {
      throw new ActionError(`A ${examYear} course already exists for this branch`);
    }
    const sections = await db.query<CourseSection>("SELECT * FROM course_sections WHERE courseId = ?", [src.id]);
    const subjects = sections.length
      ? await db.query<Subject>("SELECT * FROM subjects WHERE sectionId IN (?)", [sections.map((x) => x.id)])
      : [];
    const topics = subjects.length
      ? await db.query<Topic>("SELECT * FROM topics WHERE subjectId IN (?)", [subjects.map((x) => x.id)])
      : [];

    createdId = newId();
    await transaction(async (tx) => {
      await tx.exec("INSERT INTO courses (id, branchId, examYear, title) VALUES (?, ?, ?, ?)", [
        createdId,
        src.branchId,
        examYear,
        src.title.replace(String(src.examYear), String(examYear)),
      ]);
      for (const sec of sections) {
        const secId = newId();
        await tx.exec("INSERT INTO course_sections SET ?", [{ id: secId, courseId: createdId, name: sec.name, order: sec.order }]);
        for (const sub of subjects.filter((x) => x.sectionId === sec.id)) {
          const subId = newId();
          await tx.exec("INSERT INTO subjects SET ?", [{ id: subId, sectionId: secId, name: sub.name, order: sub.order }]);
          // Copied topics start as drafts.
          for (const t of topics.filter((x) => x.subjectId === sub.id)) {
            await tx.exec("INSERT INTO topics SET ?", [
              { id: newId(), subjectId: subId, name: t.name, group: t.group, order: t.order },
            ]);
          }
        }
      }
    });
  });
  if (result?.ok && createdId) redirect(`/admin/courses/${createdId}`);
  return result;
}

// ───────────── Sections / subjects / topics ─────────────

export async function saveSection(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const data = { name: name.parse(str(fd, "name")), order: order.parse(num(fd, "order")) };
    const sectionId = str(fd, "id");
    if (sectionId) await db.exec("UPDATE course_sections SET ? WHERE id = ?", [data, sectionId]);
    else await db.exec("INSERT INTO course_sections SET ?", [{ id: newId(), ...data, courseId: id.parse(str(fd, "courseId")) }]);
    refresh();
    return sectionId ? "Section saved" : "Section added";
  });
}

export async function deleteSection(fd: FormData) {
  await requireAdmin();
  await db.exec("DELETE FROM course_sections WHERE id = ?", [id.parse(fd.get("id"))]);
  refresh();
}

export async function saveSubject(_: ActionState, fd: FormData): Promise<ActionState> {
  return runAction(async () => {
    await requireAdmin();
    const data = { name: name.parse(str(fd, "name")), order: order.parse(num(fd, "order")) };
    const subjectId = str(fd, "id");
    if (subjectId) await db.exec("UPDATE subjects SET ? WHERE id = ?", [data, subjectId]);
    else await db.exec("INSERT INTO subjects SET ?", [{ id: newId(), ...data, sectionId: id.parse(str(fd, "sectionId")) }]);
    refresh();
    return subjectId ? "Subject saved" : "Subject added";
  });
}

export async function deleteSubject(fd: FormData) {
  await requireAdmin();
  await db.exec("DELETE FROM subjects WHERE id = ?", [id.parse(fd.get("id"))]);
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
      await db.exec("UPDATE topics SET ? WHERE id = ?", [{ ...data, isPublished: bool(fd, "isPublished") }, topicId]);
    } else {
      await db.exec("INSERT INTO topics SET ?", [{ id: newId(), ...data, subjectId: id.parse(str(fd, "subjectId")) }]);
    }
    refresh();
    return topicId ? "Topic saved" : "Topic added";
  });
}

export async function toggleTopicPublish(fd: FormData) {
  await requireAdmin();
  await db.exec("UPDATE topics SET isPublished = NOT isPublished WHERE id = ?", [id.parse(fd.get("id"))]);
  refresh();
}

export async function deleteTopic(fd: FormData) {
  await requireAdmin();
  const topicId = id.parse(fd.get("id"));
  const owner = await db.one<{ courseId: string }>(
    `SELECT cs.courseId FROM topics t JOIN subjects s ON s.id = t.subjectId JOIN course_sections cs ON cs.id = s.sectionId
      WHERE t.id = ?`,
    [topicId],
  );
  await db.exec("DELETE FROM topics WHERE id = ?", [topicId]);
  redirect(owner ? `/admin/courses/${owner.courseId}` : "/admin/courses");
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
    await db.exec(
      "INSERT INTO lessons (id, topicId, blocks) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE blocks = VALUES(blocks), updatedAt = CURRENT_TIMESTAMP(3)",
      [newId(), topicId, json(parsed.data)],
    );
    refresh();
    return "Lesson saved";
  });
}

/** Removes the topic's lesson; the app hides the Learn tab again. */
export async function deleteLesson(fd: FormData) {
  await requireAdmin();
  const topicId = id.parse(fd.get("topicId"));
  await db.exec("DELETE FROM lessons WHERE topicId = ?", [topicId]);
  redirect(`/admin/topics/${topicId}`);
}
