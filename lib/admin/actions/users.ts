"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/auth/admin";
import { db } from "@/lib/db";

/** Deletes an app user with their attempts and bookmarks (cascades). They can sign up again with OTP. */
export async function deleteUser(fd: FormData) {
  await requireAdmin();
  await db.exec("DELETE FROM users WHERE id = ?", [z.string().min(1).parse(fd.get("id"))]);
  redirect("/admin/users");
}
