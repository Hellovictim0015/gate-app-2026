import { z } from "zod";
import { OPTION_KEYS } from "@/lib/scoring";

/** Accepts "9876543210", "09876543210", "+91 98765 43210"; returns "+919876543210". */
export const indianPhone = z
  .string()
  .transform((s) => s.replace(/[\s-]/g, ""))
  .transform((s) => s.replace(/^(\+91|91|0)(?=\d{10}$)/, ""))
  .pipe(z.string().regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"))
  .transform((s) => `+91${s}`);

export const sendOtpBody = z.object({ phone: indianPhone });
export const verifyOtpBody = z.object({ phone: indianPhone, code: z.string().regex(/^\d{6}$/, "Code is 6 digits") });

export const updateMeBody = z
  .object({
    name: z.string().trim().min(1).max(80).optional(),
    selectedBranchCode: z.string().trim().toUpperCase().min(2).max(4).nullable().optional(),
  })
  .refine((b) => Object.keys(b).length > 0, "Nothing to update");

const answer = z.object({
  selectedOptions: z.array(z.enum(OPTION_KEYS)).max(OPTION_KEYS.length).optional(),
  natValue: z.number().finite().nullable().optional(),
});

export const checkAnswerBody = answer;

export const submitPaperBody = z.object({
  timeTakenSec: z.number().int().min(0).max(24 * 3600),
  answers: z
    .array(answer.extend({ questionNumber: z.number().int().min(1).max(200), timeTakenSec: z.number().int().min(0).optional() }))
    .max(200),
});

export const practiceQuery = z.object({
  difficulty: z
    .string()
    .toUpperCase()
    .pipe(z.enum(["ALL", "EASY", "MEDIUM", "HARD"]))
    .default("ALL"),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(50).default(20),
});

export const practiceAnswerBody = z.object({
  mcqId: z.string().min(1),
  selectedOption: z.enum(OPTION_KEYS),
  timeTakenSec: z.number().int().min(0).max(3600).optional(),
});

export const bookmarkTarget = z
  .object({ questionId: z.string().min(1).optional(), practiceMcqId: z.string().min(1).optional() })
  .refine((b) => !!b.questionId !== !!b.practiceMcqId, "Give exactly one of questionId or practiceMcqId");

export const bookmarkListQuery = z.object({
  type: z.enum(["all", "question", "practice"]).default("all"),
  cursor: z.string().optional(),
  limit: z.coerce.number().int().min(1).max(100).default(30),
});

export const deleteBookmarkQuery = z
  .object({
    id: z.string().min(1).optional(),
    questionId: z.string().min(1).optional(),
    practiceMcqId: z.string().min(1).optional(),
  })
  .refine(
    (q) => [q.id, q.questionId, q.practiceMcqId].filter(Boolean).length === 1,
    "Give exactly one of id, questionId or practiceMcqId",
  );
