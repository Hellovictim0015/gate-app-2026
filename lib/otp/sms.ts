import "server-only";
import { env, isProduction } from "@/lib/env";
import { ApiError } from "@/lib/api/http";

export interface SmsSender {
  sendOtp(phone: string, code: string): Promise<void>;
}

/** Development sender: prints the code to the server console instead of sending an SMS. */
class ConsoleSmsSender implements SmsSender {
  async sendOtp(phone: string, code: string) {
    console.info(`[otp] ${phone} → ${code}`);
  }
}

/**
 * Fast2SMS WhatsApp OTP: GET /dev/whatsapp with the approved template (FAST2SMS_MESSAGE_ID).
 * The template's one variable is the 6-digit code. Numbers go as 10 digits, without +91.
 */
class Fast2SmsWhatsappSender implements SmsSender {
  async sendOtp(phone: string, code: string) {
    const { SMS_API_KEY, FAST2SMS_MESSAGE_ID } = env();
    if (!SMS_API_KEY || !FAST2SMS_MESSAGE_ID) {
      throw new ApiError(500, "SMS_NOT_CONFIGURED", "WhatsApp OTP is not set up on the server");
    }
    const qs = new URLSearchParams({
      authorization: SMS_API_KEY,
      message_id: FAST2SMS_MESSAGE_ID,
      numbers: phone.replace(/^\+?91/, ""),
      variables_values: code,
    });
    try {
      const res = await fetch(`https://www.fast2sms.com/dev/whatsapp?${qs}`, { signal: AbortSignal.timeout(10_000) });
      const body = (await res.json().catch(() => null)) as { return?: boolean; message?: unknown } | null;
      if (!res.ok || !body || body.return !== true) {
        console.error("[otp] Fast2SMS WhatsApp failed:", res.status, JSON.stringify(body?.message ?? body));
        throw new Error("send failed");
      }
    } catch (err) {
      // In development the fixed OTP_DEV_CODE still works, so a failed send must not block sign-in testing.
      if (!isProduction()) {
        console.warn(`[otp] WhatsApp not sent (${phone}); use OTP_DEV_CODE in development.`);
        return;
      }
      if (err instanceof ApiError) throw err;
      throw new ApiError(502, "OTP_SEND_FAILED", "Could not send the code on WhatsApp. Try again in a moment.");
    }
  }
}

export function getSmsSender(): SmsSender {
  switch (env().SMS_PROVIDER) {
    case "fast2sms_whatsapp":
      return new Fast2SmsWhatsappSender();
    case "console":
      return new ConsoleSmsSender();
  }
}
