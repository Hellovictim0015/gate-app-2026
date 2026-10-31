import "server-only";
import Papa from "papaparse";
import { OPTION_KEYS } from "@/lib/scoring";
import { practiceMcqInput, questionInput, type PracticeMcqInput, type QuestionInput } from "@/lib/validation/content";

// Bulk import of PYQ questions (into one paper) and practice MCQs (into one topic).
// Both CSV and JSON use the same column names; see the templates in lib/admin/import-templates.ts.

export type ImportKind = "questions" | "practice";
export type ImportFormat = "csv" | "json";
export type RowError = { row: number; field: string; message: string };

export const MAX_ROWS = 2000;

type RawRow = Record<string, unknown>;

/** Parses the file into rows with normalised keys. `row` numbers match what the user sees (CSV: header is line 1). */
export function parseRows(content: string, format: ImportFormat): { rows: { row: number; data: RawRow }[]; error?: string } {
  const normaliseKeys = (o: RawRow) =>
    Object.fromEntries(Object.entries(o).map(([k, v]) => [k.trim().toLowerCase().replace(/[\s-]+/g, "_"), v]));

  if (format === "json") {
    let parsed: unknown;
    try {
      parsed = JSON.parse(content);
    } catch (e) {
      return { rows: [], error: `Not valid JSON: ${(e as Error).message}` };
    }
    const list = Array.isArray(parsed) ? parsed : (parsed as { rows?: unknown })?.rows;
    if (!Array.isArray(list)) return { rows: [], error: "JSON must be an array of objects (or { \"rows\": [...] })" };
    if (list.some((r) => typeof r !== "object" || r === null || Array.isArray(r))) {
      return { rows: [], error: "Every JSON item must be an object" };
    }
    return { rows: list.map((r, i) => ({ row: i + 1, data: normaliseKeys(r as RawRow) })) };
  }

  const res = Papa.parse<RawRow>(content.replace(/^﻿/, ""), { header: true, skipEmptyLines: "greedy" });
  if (res.errors.length && res.data.length === 0) return { rows: [], error: res.errors[0].message };
  return { rows: res.data.map((r, i) => ({ row: i + 2, data: normaliseKeys(r) })) };
}

// ── Cell helpers: CSV gives strings, JSON gives typed values ──

const text = (v: unknown) => (v === undefined || v === null ? "" : String(v).trim());
const optText = (v: unknown) => text(v) || undefined;
function optNum(v: unknown): number | undefined | null {
  const s = text(v);
  if (s === "") return undefined;
  const n = Number(s);
  return Number.isFinite(n) ? n : NaN;
}

/** option_images: ["url", null] or option_a_image … option_f_image columns (PYQ options that are figures). */
function readOptionImages(d: RawRow): (string | null)[] {
  if (Array.isArray(d.option_images)) return d.option_images.map((v) => text(v) || null);
  return OPTION_KEYS.map((k) => text(d[`option_${k.toLowerCase()}_image`]) || null);
}

/** options: ["a","b"] or option_a … option_f columns. An option with only a figure counts, with empty text. */
function readOptions(d: RawRow): string[] {
  if (Array.isArray(d.options)) return d.options.map(text);
  const images = readOptionImages(d);
  const out: string[] = [];
  for (const [i, k] of OPTION_KEYS.entries()) {
    const v = text(d[`option_${k.toLowerCase()}`]);
    if (v || images[i]) out.push(v);
    else break; // options must be contiguous from A
  }
  return out;
}

/** correct: "A", "A;C", "A, C", "ac" or ["A","C"]. */
function readKeys(v: unknown): string[] {
  const parts = Array.isArray(v) ? v.map(text) : text(v).split(/[\s,;|]+/);
  return parts
    .flatMap((p) => (/^[a-f]+$/i.test(p) && p.length > 1 ? p.split("") : [p]))
    .map((p) => p.toUpperCase())
    .filter(Boolean);
}

// Report schema field names as the file's column names.
const COLUMN_FOR: Record<string, string> = {
  correctOption: "correct",
  correctOptions: "correct",
  imageUrl: "image_url",
  optionImages: "option_images",
  natMin: "nat_min",
  natMax: "nat_max",
  negativeMarks: "negative_marks",
  topicId: "topic_id",
};
function columnName(path: PropertyKey[]) {
  if (path[0] === "options" && typeof path[1] === "number") return `option_${OPTION_KEYS[path[1]]?.toLowerCase() ?? path[1]}`;
  const head = String(path[0] ?? "row");
  return COLUMN_FOR[head] ?? head;
}

function pushZodErrors(errors: RowError[], row: number, issues: { path: PropertyKey[]; message: string }[]) {
  const seen = new Set<string>();
  for (const i of issues) {
    const field = columnName(i.path);
    if (seen.has(field)) continue;
    seen.add(field);
    errors.push({ row, field, message: i.message });
  }
}

// ── PYQ questions ──

export type TopicLookup = { byId: Map<string, string>; byName: Map<string, string[]> };

export function validateQuestions(rows: { row: number; data: RawRow }[], totalQuestions: number, topics: TopicLookup) {
  const errors: RowError[] = [];
  const valid: { row: number; data: QuestionInput }[] = [];
  const seenNumbers = new Map<number, number>();

  for (const { row, data: d } of rows) {
    const before = errors.length;
    const natAnswer = optNum(d.nat_answer);
    const candidate = {
      number: optNum(d.number),
      section: text(d.section).toUpperCase() || undefined,
      type: text(d.type).toUpperCase() || undefined,
      marks: optNum(d.marks),
      negativeMarks: optNum(d.negative_marks) ?? undefined,
      text: text(d.text),
      imageUrl: optText(d.image_url),
      options: readOptions(d),
      optionImages: readOptionImages(d).slice(0, readOptions(d).length),
      correctOptions: readKeys(d.correct),
      natMin: optNum(d.nat_min) ?? natAnswer ?? null,
      natMax: optNum(d.nat_max) ?? natAnswer ?? null,
      solution: optText(d.solution),
      topicId: undefined as string | undefined,
    };

    // Topic by id, or by exact name within this branch's courses.
    const topicId = text(d.topic_id);
    const topicName = text(d.topic);
    if (topicId) {
      if (!topics.byId.has(topicId)) errors.push({ row, field: "topic_id", message: "No topic with this id" });
      else candidate.topicId = topicId;
    } else if (topicName) {
      const ids = topics.byName.get(topicName.toLowerCase()) ?? [];
      if (ids.length === 0) errors.push({ row, field: "topic", message: `No topic named “${topicName}” in this branch's courses` });
      else if (ids.length > 1) errors.push({ row, field: "topic", message: `“${topicName}” matches ${ids.length} topics; use topic_id` });
      else candidate.topicId = ids[0];
    }

    const parsed = questionInput.safeParse(candidate);
    if (!parsed.success) pushZodErrors(errors, row, parsed.error.issues);
    else {
      const n = parsed.data.number;
      if (n > totalQuestions) errors.push({ row, field: "number", message: `Paper has ${totalQuestions} questions` });
      const dup = seenNumbers.get(n);
      if (dup) errors.push({ row, field: "number", message: `Question ${n} is also on row ${dup}` });
      seenNumbers.set(n, row);
    }
    if (errors.length === before && parsed.success) valid.push({ row, data: parsed.data });
  }
  return { valid, errors };
}

// ── Practice MCQs ──

export function validatePractice(rows: { row: number; data: RawRow }[]) {
  const errors: RowError[] = [];
  const valid: { row: number; data: PracticeMcqInput }[] = [];

  for (const { row, data: d } of rows) {
    const keys = readKeys(d.correct);
    if (keys.length > 1) {
      errors.push({ row, field: "correct", message: "Practice MCQs have exactly one correct option" });
      continue;
    }
    const parsed = practiceMcqInput.safeParse({
      difficulty: text(d.difficulty).toUpperCase() || undefined,
      order: optNum(d.order) ?? 0,
      text: text(d.text),
      imageUrl: optText(d.image_url),
      options: readOptions(d),
      correctOption: keys[0],
      explanation: text(d.explanation),
      tag: optText(d.tag),
    });
    if (!parsed.success) pushZodErrors(errors, row, parsed.error.issues);
    else valid.push({ row, data: parsed.data });
  }
  return { valid, errors };
}
