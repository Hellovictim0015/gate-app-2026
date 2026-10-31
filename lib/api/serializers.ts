import "server-only";
import type { PracticeMcq, Question, User } from "@/lib/db-types";
import { optionKey } from "@/lib/scoring";

export const options = (texts: string[], images?: (string | null)[] | null) =>
  texts.map((text, i) => ({ key: optionKey(i), text, imageUrl: images?.[i] ?? null }));

/** User row joined with its selected branch (see USER_WITH_BRANCH in lib/auth/app-auth.ts). */
export type UserWithBranch = User & { branchCode: string | null; branchName: string | null };

export function publicUser(user: UserWithBranch) {
  return {
    id: user.id,
    phone: user.phone,
    name: user.name,
    selectedBranch: user.branchCode ? { code: user.branchCode, name: user.branchName } : null,
    createdAt: user.createdAt,
  };
}

/** Question as shown before answering: no correct options, NAT range or solution. */
export function publicQuestion(q: Question) {
  return {
    id: q.id,
    number: q.number,
    section: q.section,
    type: q.type,
    marks: q.marks,
    negativeMarks: q.negativeMarks,
    text: q.text,
    imageUrl: q.imageUrl,
    options: options(q.options, q.optionImages),
  };
}

export function revealedQuestion(q: Question) {
  return {
    ...publicQuestion(q),
    correctOptions: q.correctOptions,
    natMin: q.natMin,
    natMax: q.natMax,
    solution: q.solution,
  };
}

export function publicMcq(m: PracticeMcq) {
  return {
    id: m.id,
    order: m.order,
    difficulty: m.difficulty,
    text: m.text,
    imageUrl: m.imageUrl,
    options: options(m.options),
  };
}

export function revealedMcq(m: PracticeMcq) {
  return { ...publicMcq(m), correctOption: m.correctOption, explanation: m.explanation, tag: m.tag };
}
