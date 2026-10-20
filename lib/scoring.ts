import type { QuestionType } from "@/generated/prisma/client";

export const OPTION_KEYS = ["A", "B", "C", "D", "E", "F"] as const;
export type OptionKey = (typeof OPTION_KEYS)[number];

export const optionKey = (index: number) => OPTION_KEYS[index];

type ScorableQuestion = {
  type: QuestionType;
  marks: number;
  negativeMarks: number;
  correctOptions: string[];
  natMin: number | null;
  natMax: number | null;
};

export type GivenAnswer = { selectedOptions?: string[]; natValue?: number | null };

export type ScoreResult = { isCorrect: boolean | null; marksAwarded: number };

/**
 * GATE marking rules:
 *  - MCQ: full marks if correct, −negativeMarks if wrong.
 *  - MSQ: full marks only if the selected set equals the correct set; no negative, no partial.
 *  - NAT: full marks if natMin ≤ value ≤ natMax; no negative.
 * An empty answer is skipped: isCorrect = null, 0 marks.
 */
export function scoreQuestion(q: ScorableQuestion, a: GivenAnswer): ScoreResult {
  if (q.type === "NAT") {
    if (a.natValue === undefined || a.natValue === null || Number.isNaN(a.natValue)) {
      return { isCorrect: null, marksAwarded: 0 };
    }
    const ok = q.natMin !== null && q.natMax !== null && a.natValue >= q.natMin && a.natValue <= q.natMax;
    return { isCorrect: ok, marksAwarded: ok ? q.marks : 0 };
  }

  const picked = [...new Set(a.selectedOptions ?? [])].sort();
  if (picked.length === 0) return { isCorrect: null, marksAwarded: 0 };
  const correct = [...q.correctOptions].sort();
  const ok = picked.length === correct.length && picked.every((k, i) => k === correct[i]);

  if (q.type === "MCQ") return { isCorrect: ok, marksAwarded: ok ? q.marks : -q.negativeMarks };
  return { isCorrect: ok, marksAwarded: ok ? q.marks : 0 };
}

/** Rounds to 2 decimals so -1/3 sums display sanely. */
export const round2 = (n: number) => Math.round(n * 100) / 100;
