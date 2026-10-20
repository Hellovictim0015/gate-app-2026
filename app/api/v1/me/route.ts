import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, readJson } from "@/lib/api/http";
import { getActiveBranch } from "@/lib/api/published";
import { publicUser } from "@/lib/api/serializers";
import { updateMeBody } from "@/lib/validation/api";

export const GET = handle(async (req) => {
  const user = await requireUser(req);
  const full = await db.user.findUniqueOrThrow({ where: { id: user.id }, include: { selectedBranch: true } });
  return Response.json({ user: publicUser(full) });
});

export const PATCH = handle(async (req) => {
  const user = await requireUser(req);
  const body = await readJson(req, updateMeBody);

  let selectedBranchId: string | null | undefined;
  if (body.selectedBranchCode === null) selectedBranchId = null;
  else if (body.selectedBranchCode) selectedBranchId = (await getActiveBranch(body.selectedBranchCode)).id;

  const updated = await db.user.update({
    where: { id: user.id },
    data: { name: body.name, selectedBranchId },
    include: { selectedBranch: true },
  });
  return Response.json({ user: publicUser(updated) });
});
