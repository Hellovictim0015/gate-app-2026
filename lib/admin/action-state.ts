import "server-only";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/generated/prisma/client";

export type ActionState = {
  ok: boolean;
  message?: string;
  fieldErrors?: Record<string, string>;
  /** Values to put back into a form that React reset after the action. */
  values?: Record<string, string>;
  /** Bumped on every result so forms can tell two identical results apart. */
  at?: number;
} | null;

export class ActionError extends Error {}

export function zodFieldErrors(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of err.issues) {
    const key = i.path.join(".") || "_";
    out[key] ??= i.message;
  }
  return out;
}

/**
 * Runs a server-action body and turns errors into an ActionState for useActionState.
 * redirect()/notFound() thrown inside still propagate.
 */
export async function runAction(fn: () => Promise<string | void>): Promise<ActionState> {
  try {
    const message = await fn();
    return { ok: true, message: message ?? "Saved", at: Date.now() };
  } catch (err) {
    unstable_rethrow(err);
    if (err instanceof z.ZodError) {
      return { ok: false, message: "Fix the highlighted fields", fieldErrors: zodFieldErrors(err), at: Date.now() };
    }
    if (err instanceof ActionError) return { ok: false, message: err.message, at: Date.now() };
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
      if (err.code === "P2002") return { ok: false, message: "Something with these values already exists", at: Date.now() };
      if (err.code === "P2025") return { ok: false, message: "It was deleted in the meantime", at: Date.now() };
      if (err.code === "P2003") return { ok: false, message: "It is still used elsewhere", at: Date.now() };
    }
    console.error("[admin action]", err);
    return { ok: false, message: "Something went wrong, check the server log", at: Date.now() };
  }
}

// FormData helpers: empty strings become undefined so Zod defaults/optionals apply.
export const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === "string" && v.trim() !== "" ? v.trim() : undefined;
};
export const num = (fd: FormData, k: string) => {
  const v = str(fd, k);
  return v === undefined ? undefined : Number(v);
};
export const bool = (fd: FormData, k: string) => fd.get(k) === "on" || fd.get(k) === "true";
