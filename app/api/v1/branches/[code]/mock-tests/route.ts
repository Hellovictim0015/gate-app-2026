import { optionalUser } from "@/lib/auth/app-auth";
import { handle, readQuery } from "@/lib/api/http";
import { pagingQuery } from "@/lib/api/paging";
import { listMockTests } from "@/lib/mock/mock-tests";

// The ready-made mock tests of a branch, plus the pattern analysis of its PYQs they were built from.
export const GET = handle(async (req, ctx: { params: Promise<{ code: string }> }) => {
  await optionalUser(req);
  return Response.json(await listMockTests((await ctx.params).code, readQuery(req, pagingQuery(20))));
});
