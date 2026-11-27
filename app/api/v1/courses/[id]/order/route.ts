import { requireUser } from "@/lib/auth/app-auth";
import { db } from "@/lib/db";
import { ApiError, handle, notFound } from "@/lib/api/http";
import { PUBLISHED_COURSES, type CourseWithBranch } from "@/lib/api/course";
import { createRazorpayOrder, gatewayConfig, ownsCourse, recordOrder } from "@/lib/payments/razorpay";

// Starts a checkout for a paid course. The price comes from the database, never from the app.
export const POST = handle(async (req, ctx: { params: Promise<{ id: string }> }) => {
  const user = await requireUser(req);
  const course = await db.one<CourseWithBranch>(`${PUBLISHED_COURSES} AND c.id = ?`, [(await ctx.params).id]);
  if (!course) throw notFound("Course");

  const cfg = await gatewayConfig();
  if (!cfg.enabled || !cfg.keyId || !cfg.keySecret) throw new ApiError(503, "PAYMENTS_OFF", "Payments are not available yet");
  if (course.price <= 0) throw new ApiError(409, "FREE_COURSE", "This course is free");
  if (await ownsCourse(user.id, course.id)) throw new ApiError(409, "ALREADY_OWNED", "You already own this course");

  const order = await createRazorpayOrder(cfg, {
    amount: course.price,
    receipt: `c_${course.id}`.slice(0, 40),
    notes: { userId: user.id, courseId: course.id },
  });
  await recordOrder({ userId: user.id, courseId: course.id, amount: order.amount, razorpayOrderId: order.id });

  return Response.json({
    keyId: cfg.keyId, // public key id, safe for the app
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    name: "GateX",
    description: course.title,
  });
});
