import { z } from "zod";
import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { ApiError, badRequest, handle, readJson } from "@/lib/api/http";
import { gatewayConfig, grantPurchase, verifyCheckoutSignature, type OrderRow } from "@/lib/payments/razorpay";

const body = z.object({
  razorpayOrderId: z.string().min(5).max(64),
  razorpayPaymentId: z.string().min(5).max(64),
  razorpaySignature: z.string().min(10).max(200),
});

// Called by the app after Razorpay Checkout succeeds. Access is granted only if the signature is valid.
export const POST = handle(async (req) => {
  const user = await requireUser(req);
  const input = await readJson(req, body);
  const cfg = await gatewayConfig();
  if (!cfg.keySecret) throw new ApiError(503, "PAYMENTS_OFF", "Payments are not available yet");

  const order = await db.one<OrderRow>("SELECT * FROM payment_orders WHERE razorpayOrderId = ? AND userId = ?", [
    input.razorpayOrderId,
    user.id,
  ]);
  if (!order) throw badRequest("Unknown order");
  if (!verifyCheckoutSignature(input.razorpayOrderId, input.razorpayPaymentId, input.razorpaySignature, cfg.keySecret)) {
    throw badRequest("Payment could not be verified");
  }
  await grantPurchase(order, input.razorpayPaymentId);
  return Response.json({ ok: true, courseId: order.courseId });
});
