import { db } from "@/lib/db";
import { gatewayConfig, grantPurchase, verifyWebhookSignature, type OrderRow } from "@/lib/payments/razorpay";

// Razorpay → server. Backup for the case where the app is closed before it can call /payments/verify.
// Set this URL and the events payment.captured + order.paid in the Razorpay dashboard (Admin → Payments shows them).
export async function POST(req: Request) {
  const raw = await req.text();
  const signature = req.headers.get("x-razorpay-signature") ?? "";
  const cfg = await gatewayConfig();
  if (!cfg.webhookSecret || !signature || !verifyWebhookSignature(raw, signature, cfg.webhookSecret)) {
    return new Response("invalid signature", { status: 400 });
  }

  let event: { event?: string; payload?: { payment?: { entity?: { id?: string; order_id?: string; status?: string } } } };
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response("bad body", { status: 400 });
  }
  if (event.event !== "payment.captured" && event.event !== "order.paid") return new Response("ignored", { status: 200 });

  const pay = event.payload?.payment?.entity;
  if (!pay?.order_id || !pay.id) return new Response("ignored", { status: 200 });
  const order = await db.one<OrderRow>("SELECT * FROM payment_orders WHERE razorpayOrderId = ?", [pay.order_id]);
  if (!order) return new Response("unknown order", { status: 200 }); // not ours: acknowledge so Razorpay stops retrying
  await grantPurchase(order, pay.id);
  return new Response("ok", { status: 200 });
}
