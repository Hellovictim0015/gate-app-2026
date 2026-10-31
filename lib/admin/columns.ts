import "server-only";
import { json } from "@/lib/db";
import type { PracticeMcqInput, QuestionInput } from "@/lib/validation/content";

// Validated input → column values for INSERT/UPDATE (JSON columns stringified).

export const questionColumns = (q: QuestionInput) => ({
  ...q,
  options: json(q.options),
  optionImages: q.optionImages ? json(q.optionImages) : null,
  correctOptions: json(q.correctOptions),
});

export const mcqColumns = (m: PracticeMcqInput) => ({ ...m, options: json(m.options) });
