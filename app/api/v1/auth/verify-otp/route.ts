import { signAppToken } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { handle, readJson } from "@/lib/api/http";
import { publicUser } from "@/lib/api/serializers";
import { verifyOtp } from "@/lib/otp/otp-service";
import { verifyOtpBody } from "@/lib/validation/api";

export const POST = handle(async (req) => {
  const { phone, code } = await readJson(req, verifyOtpBody);
  await verifyOtp(phone, code);

  const existing = await db.user.findUnique({ where: { phone }, select: { id: true } });
  const user = await db.user.upsert({
    where: { phone },
    create: { phone },
    update: {},
    include: { selectedBranch: true },
  });
  const token = await signAppToken(user.id);

  return Response.json({ token, user: publicUser(user), isNewUser: !existing });
});
