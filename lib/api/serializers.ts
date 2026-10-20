import "server-only";
import type { Branch, PracticeMcq, Question, User } from "@/generated/prisma/client";
import { optionKey } from "@/lib/scoring";

export const options = (texts: string[]) => texts.map((text, i) => ({ key: optionKey(i), text }));

export function publicUser(user: User & { selectedBranch?: Branch | null }) {
  return {
    id: user.id,
    phone: user.phone,
    name: user.name,
    selectedBranch: user.selectedBranch ? { code: user.selectedBranch.code, name: user.selectedBranch.name } : null,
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
    options: options(q.options),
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
