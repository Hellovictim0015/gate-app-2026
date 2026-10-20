import { handle, readJson } from "@/lib/api/http";
import { sendOtp } from "@/lib/otp/otp-service";
import { sendOtpBody } from "@/lib/validation/api";

export const POST = handle(async (req) => {
  const { phone } = await readJson(req, sendOtpBody);
  const result = await sendOtp(phone);
  return Response.json({ phone, ...result });
});
