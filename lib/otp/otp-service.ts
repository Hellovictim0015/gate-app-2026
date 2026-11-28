import "server-only";
import { createHash, randomInt, timingSafeEqual } from "node:crypto";
import { db, newId, transaction } from "@/lib/db";
import type { OtpRequest } from "@/lib/db-types";
import { env, isProduction } from "@/lib/env";
import { ApiError } from "@/lib/api/http";
import { getSmsSender } from "./sms";
import { REVIEW_CODE, isReviewPhone } from "./review-account";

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
  // The Play review demo number needs no message: it signs in with a fixed code.
  if (isReviewPhone(phone)) return { expiresInSec: OTP_TTL_SEC, resendAfterSec: OTP_RESEND_AFTER_SEC };
  const latest = await db.one<OtpRequest>("SELECT * FROM otp_requests WHERE phone = ? ORDER BY createdAt DESC LIMIT 1", [
    phone,
  ]);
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
  await transaction(async (tx) => {
    // Only the newest code is valid.
    await tx.exec("UPDATE otp_requests SET consumedAt = ? WHERE phone = ? AND consumedAt IS NULL", [new Date(now), phone]);
    await tx.exec("INSERT INTO otp_requests (id, phone, codeHash, expiresAt) VALUES (?, ?, ?, ?)", [
      newId(),
      phone,
      hashCode(code),
      new Date(now + OTP_TTL_SEC * 1000),
    ]);
  });
  await getSmsSender().sendOtp(phone, code);

  return { expiresInSec: OTP_TTL_SEC, resendAfterSec: OTP_RESEND_AFTER_SEC };
}

/** Throws ApiError on any failure; returns normally when the code is accepted. */
export async function verifyOtp(phone: string, code: string) {
  if (isReviewPhone(phone)) {
    if (code === REVIEW_CODE) return;
    throw new ApiError(400, "OTP_INVALID", "Incorrect code", { attemptsLeft: OTP_MAX_ATTEMPTS });
  }
  const req = await db.one<OtpRequest>(
    "SELECT * FROM otp_requests WHERE phone = ? AND consumedAt IS NULL ORDER BY createdAt DESC LIMIT 1",
    [phone],
  );
  if (!req) throw new ApiError(400, "OTP_NOT_REQUESTED", "Request a code first");
  if (req.expiresAt.getTime() < Date.now()) throw new ApiError(400, "OTP_EXPIRED", "Code expired, request a new one");
  if (req.attempts >= OTP_MAX_ATTEMPTS) {
    throw new ApiError(429, "OTP_LOCKED", "Too many wrong attempts, request a new code");
  }

  const devCode = env().OTP_DEV_CODE;
  const ok = sameHash(hashCode(code), req.codeHash) || (!isProduction() && !!devCode && code === devCode);

  if (!ok) {
    await db.exec("UPDATE otp_requests SET attempts = attempts + 1 WHERE id = ?", [req.id]);
    const attemptsLeft = Math.max(0, OTP_MAX_ATTEMPTS - (req.attempts + 1));
    throw new ApiError(400, "OTP_INVALID", "Incorrect code", { attemptsLeft });
  }

  // Conditional update so two concurrent verifies can't both succeed.
  const consumed = await db.exec("UPDATE otp_requests SET consumedAt = ? WHERE id = ? AND consumedAt IS NULL", [
    new Date(),
    req.id,
  ]);
  if (consumed.affectedRows === 0) throw new ApiError(400, "OTP_NOT_REQUESTED", "Request a code first");
}
