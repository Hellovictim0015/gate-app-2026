import { findUser, requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, readJson } from "@/lib/api/http";
import { getActiveBranch } from "@/lib/api/published";
import { publicUser } from "@/lib/api/serializers";
import { updateMeBody } from "@/lib/validation/api";

export const GET = handle(async (req) => {
  const user = await requireUser(req);
  return Response.json({ user: publicUser(user) });
});

// Deletes the signed-in user's account. Attempts, answers, bookmarks, orders and purchases go with it (FK cascade).
export const DELETE = handle(async (req) => {
  const user = await requireUser(req);
  await db.exec("DELETE FROM otp_requests WHERE phone = ?", [user.phone]);
  await db.exec("DELETE FROM users WHERE id = ?", [user.id]);
  return new Response(null, { status: 204 });
});

export const PATCH = handle(async (req) => {
  const user = await requireUser(req);
  const body = await readJson(req, updateMeBody);

  const set: Record<string, unknown> = {};
  if (body.name !== undefined) set.name = body.name;
  if (body.selectedBranchCode === null) set.selectedBranchId = null;
  else if (body.selectedBranchCode) set.selectedBranchId = (await getActiveBranch(body.selectedBranchCode)).id;

  if (Object.keys(set).length) await db.exec("UPDATE users SET ? WHERE id = ?", [set, user.id]);
  return Response.json({ user: publicUser((await findUser(user.id))!) });
});
