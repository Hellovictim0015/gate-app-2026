import "server-only";
import { createHash, randomInt, timingSafeEqual } from "node:crypto";
import { db } from "@/lib/db";
import { env, isProduction } from "@/lib/env";
import { ApiError } from "@/lib/api/http";
import { getSmsSender } from "./sms";

export const OTP_TTL_SEC = 10 * 60;
export const OTP_RESEND_AFTER_SEC = 30;
export const OTP_MAX_ATTEMPTS = 5;

const hashCode = (code: string) => createHash("sha256").update(`${code}:${env().OTP_PEPPER}`).digest("hex");

function sameHash(a: string, b: string) {
  const ab = Buffer.from(a, "hex");
  const bb = Buffer.from(b, "hex");
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export async function sendOtp(phone: string) {
  const latest = await db.otpRequest.findFirst({ where: { phone }, orderBy: { createdAt: "desc" } });
  const now = Date.now();
  if (latest) {
    const waitSec = Math.ceil((latest.createdAt.getTime() + OTP_RESEND_AFTER_SEC * 1000 - now) / 1000);
    if (waitSec > 0) {
      throw new ApiError(429, "OTP_RESEND_TOO_SOON", `Wait ${waitSec}s before requesting a new code`, {
        retryAfterSec: waitSec,
      });
    }
  }

  const code = String(randomInt(0, 1_000_000)).padStart(6, "0");
  await db.$transaction([
    // Only the newest code is valid.
    db.otpRequest.updateMany({ where: { phone, consumedAt: null }, data: { consumedAt: new Date(now) } }),
    db.otpRequest.create({
      data: { phone, codeHash: hashCode(code), expiresAt: new Date(now + OTP_TTL_SEC * 1000) },
    }),
  ]);
  await getSmsSender().sendOtp(phone, code);

  return { expiresInSec: OTP_TTL_SEC, resendAfterSec: OTP_RESEND_AFTER_SEC };
}

/** Throws ApiError on any failure; returns normally when the code is accepted. */
export async function verifyOtp(phone: string, code: string) {
  const req = await db.otpRequest.findFirst({
    where: { phone, consumedAt: null },
    orderBy: { createdAt: "desc" },
  });
  if (!req) throw new ApiError(400, "OTP_NOT_REQUESTED", "Request a code first");
  if (req.expiresAt.getTime() < Date.now()) throw new ApiError(400, "OTP_EXPIRED", "Code expired, request a new one");
  if (req.attempts >= OTP_MAX_ATTEMPTS) {
    throw new ApiError(429, "OTP_LOCKED", "Too many wrong attempts, request a new code");
  }

  const devCode = env().OTP_DEV_CODE;
  const ok = sameHash(hashCode(code), req.codeHash) || (!isProduction() && !!devCode && code === devCode);

  if (!ok) {
    const updated = await db.otpRequest.update({ where: { id: req.id }, data: { attempts: { increment: 1 } } });
    const attemptsLeft = Math.max(0, OTP_MAX_ATTEMPTS - updated.attempts);
    throw new ApiError(400, "OTP_INVALID", "Incorrect code", { attemptsLeft });
  }

  // Conditional update so two concurrent verifies can't both succeed.
  const consumed = await db.otpRequest.updateMany({
    where: { id: req.id, consumedAt: null },
    data: { consumedAt: new Date() },
  });
  if (consumed.count === 0) throw new ApiError(400, "OTP_NOT_REQUESTED", "Request a code first");
}
