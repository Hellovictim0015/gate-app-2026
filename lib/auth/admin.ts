import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { env, isProduction } from "@/lib/env";
import { ADMIN_COOKIE, ADMIN_SESSION_HOURS, signAdminToken, verifyAdminToken } from "./admin-token";

export type CurrentAdmin = { id: string; email: string; name: string };

/** Current admin or null. Every admin page, server action and admin route handler goes through this. */
export async function getAdmin(): Promise<CurrentAdmin | null> {
  const id = await verifyAdminToken((await cookies()).get(ADMIN_COOKIE)?.value);
  if (!id) return null;
  return db.adminUser.findUnique({ where: { id }, select: { id: true, email: true, name: true } });
}

export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function startAdminSession(adminId: string) {
  env(); // fail loudly if ADMIN_SESSION_SECRET is missing or short
  (await cookies()).set(ADMIN_COOKIE, await signAdminToken(adminId), {
    httpOnly: true,
    secure: isProduction(),
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_HOURS * 3600,
  });
}

export async function endAdminSession() {
  (await cookies()).delete(ADMIN_COOKIE);
}
