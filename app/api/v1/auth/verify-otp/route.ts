import { findUser, signAppToken } from "@/lib/auth/app-auth";
import { db, newId } from "@/lib/db";
import { handle, readJson } from "@/lib/api/http";
import { publicUser } from "@/lib/api/serializers";
import { verifyOtp } from "@/lib/otp/otp-service";
import { isReviewPhone } from "@/lib/otp/review-account";
import { verifyOtpBody } from "@/lib/validation/api";

export const POST = handle(async (req) => {
  const { phone, code } = await readJson(req, verifyOtpBody);
  await verifyOtp(phone, code);

  // INSERT IGNORE: a first login creates the user; a race with another login is harmless.
  const created = await db.exec("INSERT IGNORE INTO users (id, phone) VALUES (?, ?)", [newId(), phone]);
  const row = await db.one<{ id: string }>("SELECT id FROM users WHERE phone = ?", [phone]);
  const user = (await findUser(row!.id))!;
  // Play review demo account: owns every course so the reviewer can open the whole app.
  if (isReviewPhone(phone)) {
    await db.exec("INSERT IGNORE INTO course_purchases (userId, courseId) SELECT ?, id FROM courses", [user.id]);
  }
  const token = await signAppToken(user.id);

  return Response.json({ token, user: publicUser(user), isNewUser: created.affectedRows === 1 });
});
