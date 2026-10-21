"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import type { AdminUser } from "@/lib/db-types";
import { endAdminSession, startAdminSession } from "@/lib/auth/admin";
import type { ActionState } from "@/lib/admin/action-state";

const loginSchema = z.object({
  email: z.email().transform((e) => e.toLowerCase()),
  password: z.string().min(1),
  next: z.string().optional(),
});

// Compared against when the email is unknown, so timing doesn't reveal which emails exist.
let dummyHash: Promise<string> | undefined;
const getDummyHash = () => (dummyHash ??= bcrypt.hash("not-a-real-password", 12));

export async function login(_: ActionState, fd: FormData): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: fd.get("email"),
    password: fd.get("password"),
    next: fd.get("next") || undefined,
  });
  if (!parsed.success) return { ok: false, message: "Enter your email and password", at: Date.now() };

  const admin = await db.one<AdminUser>("SELECT * FROM admin_users WHERE email = ?", [parsed.data.email]);
  const valid = await bcrypt.compare(parsed.data.password, admin?.passwordHash ?? (await getDummyHash()));
  if (!admin || !valid) {
    return { ok: false, message: "Email or password is incorrect", values: { email: parsed.data.email }, at: Date.now() };
  }

  await startAdminSession(admin.id);
  // Only same-site admin paths, never an open redirect.
  const next = parsed.data.next;
  redirect(next && /^\/admin(\/[\w\-/]*)?$/.test(next) ? next : "/admin");
}

export async function logout() {
  await endAdminSession();
  redirect("/admin/login");
}
