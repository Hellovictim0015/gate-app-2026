import { z } from "zod";
import { OPTION_KEYS } from "@/lib/scoring";

// Shared by the admin panel, bulk import and the seed script.

const optionKey = z.enum(OPTION_KEYS);
const trimmed = z.string().trim();
// Accepts missing, null or blank and normalises all three to null.
const optionalText = trimmed.nullish().transform((v) => (v ? v : null));
const optionalNumber = z.number().finite().nullable().optional();

export const questionInput = z
  .object({
    number: z.number().int().min(1).max(200),
    section: z.enum(["GA", "CORE"]),
    type: z.enum(["MCQ", "MSQ", "NAT"]),
    marks: z.union([z.literal(1), z.literal(2)]),
    negativeMarks: z.number().min(0).max(2).optional(),
    text: trimmed.min(1, "Question text is required"),
    imageUrl: optionalText,
    // An option may be text, a figure, or both; optionImages[i] belongs to options[i].
    options: z.array(trimmed).max(OPTION_KEYS.length).default([]),
    optionImages: z.array(optionalText).max(OPTION_KEYS.length).nullish(),
    correctOptions: z.array(optionKey).default([]),
    natMin: optionalNumber,
    natMax: optionalNumber,
    solution: optionalText,
    topicId: optionalText,
  })
  .superRefine((q, ctx) => {
    const issue = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    if (q.type === "NAT") {
      if (q.options.length) issue("options", "NAT questions have no options");
      if (q.natMin == null || q.natMax == null) issue("natMin", "NAT needs natMin and natMax");
      else if (q.natMin > q.natMax) issue("natMax", "natMax must be ≥ natMin");
      return;
    }
    if (q.options.length < 2) issue("options", "Give at least 2 options");
    const images = q.optionImages ?? [];
    if (images.length > q.options.length) issue("optionImages", "There are more option figures than options");
    q.options.forEach((o, i) => {
      if (!o && !images[i]) ctx.addIssue({ code: "custom", path: ["options", i], message: "Option needs text or a figure" });
    });
    if (q.type === "MCQ" && q.correctOptions.length !== 1) issue("correctOptions", "MCQ has exactly 1 correct option");
    if (q.type === "MSQ" && q.correctOptions.length < 1) issue("correctOptions", "MSQ needs at least 1 correct option");
    const valid = OPTION_KEYS.slice(0, q.options.length) as readonly string[];
    for (const k of q.correctOptions) if (!valid.includes(k)) issue("correctOptions", `Option ${k} does not exist`);
  })
  .transform((q) => ({
    ...q,
    // GATE: MCQ loses 1/3 of its marks when wrong; MSQ and NAT have no negative marking.
    negativeMarks: q.type === "MCQ" ? (q.negativeMarks ?? q.marks / 3) : 0,
    // One entry per option, or null when no option has a figure.
    optionImages:
      q.type !== "NAT" && q.optionImages?.some(Boolean) ? q.options.map((_, i) => q.optionImages?.[i] ?? null) : null,
    correctOptions: q.type === "NAT" ? [] : [...new Set(q.correctOptions)].sort(),
    natMin: q.type === "NAT" ? (q.natMin ?? null) : null,
    natMax: q.type === "NAT" ? (q.natMax ?? null) : null,
  }));
export type QuestionInput = z.infer<typeof questionInput>;

export const practiceMcqInput = z
  .object({
    difficulty: z.enum(["EASY", "MEDIUM", "HARD"]),
    order: z.number().int().min(0).default(0),
    text: trimmed.min(1, "Question text is required"),
    imageUrl: optionalText,
    options: z.array(trimmed.min(1, "Option text cannot be empty")).min(2).max(OPTION_KEYS.length),
    correctOption: optionKey,
    explanation: trimmed.min(1, "Explanation is required"),
    tag: optionalText,
  })
  .superRefine((m, ctx) => {
    if (OPTION_KEYS.indexOf(m.correctOption) >= m.options.length) {
      ctx.addIssue({ code: "custom", path: ["correctOption"], message: `Option ${m.correctOption} does not exist` });
    }
  });
export type PracticeMcqInput = z.infer<typeof practiceMcqInput>;

// ───────────── Lesson blocks ─────────────

const blockId = z.string().min(1);

export const lessonBlock = z.discriminatedUnion("type", [
  z.object({ id: blockId, type: z.literal("text"), heading: optionalText, body: trimmed.min(1) }),
  z.object({
    id: blockId,
    type: z.literal("formula"),
    label: optionalText,
    expression: trimmed.min(1), // plain text or LaTeX
    note: optionalText,
  }),
  z.object({
    id: blockId,
    type: z.literal("image"),
    url: trimmed.min(1),
    alt: trimmed.min(1, "Alt text is required"),
    caption: optionalText,
  }),
  z.object({
    id: blockId,
    type: z.literal("table"),
    caption: optionalText,
    headers: z.array(trimmed).min(1),
    rows: z.array(z.array(trimmed)).min(1),
  }),
  z.object({
    id: blockId,
    type: z.literal("example"),
    title: optionalText,
    question: trimmed.min(1),
    // Blank lines from the editor's one-step-per-line box are dropped.
    steps: z
      .array(trimmed)
      .transform((s) => s.filter(Boolean))
      .pipe(z.array(z.string()).min(1, "Add at least one step")),
    answer: trimmed.min(1),
  }),
  z.object({
    id: blockId,
    type: z.literal("callout"),
    variant: z.enum(["tip", "trap", "note"]),
    title: optionalText,
    body: trimmed.min(1),
  }),
]);
export type LessonBlock = z.infer<typeof lessonBlock>;
export type LessonBlockType = LessonBlock["type"];

export const lessonBlocks = z.array(lessonBlock).max(200);
