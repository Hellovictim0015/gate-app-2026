import "server-only";
import { env } from "@/lib/env";

export interface SmsSender {
  sendOtp(phone: string, code: string): Promise<void>;
}

/** Development sender: prints the code to the server console instead of sending an SMS. */
class ConsoleSmsSender implements SmsSender {
  async sendOtp(phone: string, code: string) {
    console.info(`[otp] ${phone} → ${code}`);
  }
}

// To add a real provider (MSG91, Twilio, …): implement SmsSender, add its name to
// SMS_PROVIDER in lib/env.ts and return it below when SMS_API_KEY is set.
export function getSmsSender(): SmsSender {
  switch (env().SMS_PROVIDER) {
    case "console":
      return new ConsoleSmsSender();
  }
}
