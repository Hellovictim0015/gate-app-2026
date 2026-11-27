import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { db, newId, transaction } from "@/lib/db";
import { ApiError, paymentRequired } from "@/lib/api/http";
import { getSetting } from "@/lib/settings";

/** Setting keys edited in Admin → Payments. */
export const RZP = {
  enabled: "razorpay.enabled",
  keyId: "razorpay.keyId",
  keySecret: "razorpay.keySecret",
  webhookSecret: "razorpay.webhookSecret",
} as const;

export type GatewayConfig = {
  enabled: boolean;
  keyId: string | null;
  keySecret: string | null;
  webhookSecret: string | null;
};

export async function gatewayConfig(): Promise<GatewayConfig> {
  const [enabled, keyId, keySecret, webhookSecret] = await Promise.all([
    getSetting(RZP.enabled),
    getSetting(RZP.keyId),
    getSetting(RZP.keySecret),
    getSetting(RZP.webhookSecret),
  ]);
  return { enabled: enabled === "1", keyId, keySecret, webhookSecret };
}

/** True when the admin turned payments on and saved a usable key pair. Until then every course stays open. */
export async function paymentsEnabled(): Promise<boolean> {
  const c = await gatewayConfig();
  return c.enabled && !!c.keyId && !!c.keySecret;
}

// ───────────── Razorpay REST (no SDK needed) ─────────────

export type RazorpayOrder = { id: string; amount: number; currency: string; status: string };

export async function createRazorpayOrder(
  cfg: GatewayConfig,
  input: { amount: number; receipt: string; notes: Record<string, string> },
): Promise<RazorpayOrder> {
  if (!cfg.keyId || !cfg.keySecret) throw new ApiError(503, "PAYMENTS_OFF", "Payments are not set up yet");
  let res: Response;
  try {
    res = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Basic ${Buffer.from(`${cfg.keyId}:${cfg.keySecret}`).toString("base64")}`,
      },
      body: JSON.stringify({ amount: input.amount, currency: "INR", receipt: input.receipt, notes: input.notes }),
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    throw new ApiError(502, "GATEWAY_UNREACHABLE", "Could not reach the payment gateway, try again");
  }
  const body = (await res.json().catch(() => null)) as { error?: { description?: string } } & Partial<RazorpayOrder> | null;
  if (!res.ok || !body?.id) {
    console.error("[razorpay] order failed", res.status, body?.error?.description);
    // 401 means the saved key pair is wrong: tell the admin through the log, show the user a neutral message.
    throw new ApiError(502, "GATEWAY_ERROR", "The payment gateway rejected the request, try again later");
  }
  return { id: body.id, amount: body.amount ?? input.amount, currency: body.currency ?? "INR", status: body.status ?? "created" };
}

// ───────────── Signatures ─────────────

function safeEqualHex(a: string, b: string): boolean {
  const x = Buffer.from(a, "utf8");
  const y = Buffer.from(b, "utf8");
  return x.length === y.length && timingSafeEqual(x, y);
}

/** Checkout success callback: HMAC_SHA256(order_id|payment_id, key_secret) must equal razorpay_signature. */
export function verifyCheckoutSignature(orderId: string, paymentId: string, signature: string, keySecret: string): boolean {
  const expected = createHmac("sha256", keySecret).update(`${orderId}|${paymentId}`).digest("hex");
  return safeEqualHex(expected, signature);
}

/** Webhook: HMAC_SHA256(raw body, webhook secret) must equal the X-Razorpay-Signature header. */
export function verifyWebhookSignature(rawBody: string, signature: string, webhookSecret: string): boolean {
  const expected = createHmac("sha256", webhookSecret).update(rawBody).digest("hex");
  return safeEqualHex(expected, signature);
}

// ───────────── Orders and access ─────────────

export type OrderRow = {
  id: string;
  userId: string;
  courseId: string;
  amount: number;
  currency: string;
  razorpayOrderId: string;
  status: "CREATED" | "PAID" | "FAILED";
};

export async function recordOrder(input: { userId: string; courseId: string; amount: number; razorpayOrderId: string }) {
  const id = newId();
  await db.exec("INSERT INTO payment_orders (id, userId, courseId, amount, currency, razorpayOrderId) VALUES (?, ?, ?, ?, 'INR', ?)", [
    id,
    input.userId,
    input.courseId,
    input.amount,
    input.razorpayOrderId,
  ]);
  return id;
}

/** Marks the order paid and gives the user the course. Safe to call twice (checkout callback and webhook). */
export async function grantPurchase(order: OrderRow, paymentId: string): Promise<void> {
  await transaction(async (tx) => {
    await tx.exec(
      "UPDATE payment_orders SET status = 'PAID', razorpayPaymentId = ?, paidAt = COALESCE(paidAt, CURRENT_TIMESTAMP(3)) WHERE id = ?",
      [paymentId, order.id],
    );
    await tx.exec("INSERT IGNORE INTO course_purchases (userId, courseId, orderId) VALUES (?, ?, ?)", [
      order.userId,
      order.courseId,
      order.id,
    ]);
  });
}

export async function ownsCourse(userId: string, courseId: string): Promise<boolean> {
  return !!(await db.one("SELECT 1 AS x FROM course_purchases WHERE userId = ? AND courseId = ?", [userId, courseId]));
}

/** What the app needs to render a course's price and lock state. */
export async function courseAccess(userId: string | null, course: { id: string; price: number }) {
  const enabled = await paymentsEnabled();
  const owned = course.price > 0 && userId ? await ownsCourse(userId, course.id) : false;
  const paid = enabled && course.price > 0;
  return {
    price: course.price, // paise; always sent, so the app can show it before payments are switched on
    currency: "INR",
    paid, // true when this course must be bought (payments on)
    owned,
    locked: paid && !owned,
    gatewayOn: enabled,
  };
}

/** Throws 402 when the topic belongs to a paid course the user has not bought. */
export async function requireTopicAccess(userId: string, topicId: string): Promise<void> {
  if (!(await paymentsEnabled())) return;
  const course = await db.one<{ id: string; price: number }>(
    `SELECT c.id, c.price FROM topics t
       JOIN subjects s ON s.id = t.subjectId
       JOIN course_sections cs ON cs.id = s.sectionId
       JOIN courses c ON c.id = cs.courseId
      WHERE t.id = ?`,
    [topicId],
  );
  if (!course || course.price <= 0) return;
  if (!(await ownsCourse(userId, course.id))) throw paymentRequired("Buy this course to continue", { courseId: course.id, price: course.price });
}

/** Throws 402 when the branch's course is paid and the user has not bought it (papers, mocks and their answers). */
export async function requireBranchAccess(userId: string, branchCode: string): Promise<void> {
  if (!(await paymentsEnabled())) return;
  const courses = await db.query<{ id: string; price: number }>(
    `SELECT c.id, c.price FROM courses c JOIN branches b ON b.id = c.branchId
      WHERE b.code = ? AND c.isPublished = 1 AND c.price > 0 ORDER BY c.examYear DESC`,
    [branchCode],
  );
  if (!courses.length) return;
  for (const c of courses) if (await ownsCourse(userId, c.id)) return;
  throw paymentRequired("Buy this course to continue", { courseId: courses[0].id, price: courses[0].price });
}
