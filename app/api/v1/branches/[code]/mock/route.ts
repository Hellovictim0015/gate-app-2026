import { requireUser } from "@/lib/auth/app-auth";
import { requireBranchAccess } from "@/lib/payments/razorpay";
import { handle } from "@/lib/api/http";
import { createMockTest } from "@/lib/mock/mock-tests";

// Builds a new 65-question mock for the branch from its PYQs. Every call gives a fresh set.
export const POST = handle(async (req, ctx: RouteContext<"/api/v1/branches/[code]/mock">) => {
  const user = await requireUser(req);
  await requireBranchAccess(user.id, (await ctx.params).code.toUpperCase());
  const mock = await createMockTest((await ctx.params).code);
  return Response.json({ id: mock.id, branchCode: mock.branchCode }, { status: 201 });
});
