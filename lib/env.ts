import "server-only";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.string().min(1, "DATABASE_URL is required"),

  // Mobile app auth
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters"),
  JWT_EXPIRES_IN: z.string().default("30d"),

  // OTP
  OTP_PEPPER: z.string().min(16, "OTP_PEPPER must be at least 16 characters"),
  OTP_DEV_CODE: z
    .string()
    .regex(/^\d{6}$/, "OTP_DEV_CODE must be 6 digits")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  SMS_PROVIDER: z.enum(["console"]).default("console"),
  SMS_API_KEY: z.string().optional(),

  // Admin panel
  ADMIN_SESSION_SECRET: z.string().min(32, "ADMIN_SESSION_SECRET must be at least 32 characters"),

  // Uploads
  UPLOAD_DIR: z.string().default("public/uploads"),
  UPLOAD_PUBLIC_PATH: z.string().default("/uploads"),
  UPLOAD_MAX_BYTES: z.coerce.number().int().positive().default(2 * 1024 * 1024),
});

export type Env = z.infer<typeof envSchema>;

let cached: Env | undefined;

/** Parsed lazily so `next build` doesn't need secrets for pages that never touch them. */
export function env(): Env {
  if (!cached) {
    const parsed = envSchema.safeParse(process.env);
    if (!parsed.success) {
      const issues = parsed.error.issues.map((i) => `  ${i.path.join(".")}: ${i.message}`).join("\n");
      throw new Error(`Invalid environment variables:\n${issues}`);
    }
    cached = parsed.data;
  }
  return cached;
}

export const isProduction = () => env().NODE_ENV === "production";
