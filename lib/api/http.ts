import "server-only";
import { unstable_rethrow } from "next/navigation";
import { z } from "zod";
import { isDuplicate } from "@/lib/db";

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string,
    public details?: unknown,
  ) {
    super(message);
  }
}

export const badRequest = (message: string, details?: unknown) =>
  new ApiError(400, "BAD_REQUEST", message, details);
export const unauthorized = (message = "Sign in required") => new ApiError(401, "UNAUTHORIZED", message);
export const forbidden = (message = "Not allowed") => new ApiError(403, "FORBIDDEN", message);
export const paymentRequired = (message = "Buy this course to continue", details?: unknown) =>
  new ApiError(402, "PAYMENT_REQUIRED", message, details);
export const notFound = (what = "Resource") => new ApiError(404, "NOT_FOUND", `${what} not found`);

export function errorResponse(err: unknown): Response {
  if (err instanceof ApiError) {
    return Response.json(
      { error: { code: err.code, message: err.message, ...(err.details !== undefined && { details: err.details }) } },
      { status: err.status },
    );
  }
  if (err instanceof z.ZodError) {
    return Response.json(
      {
        error: {
          code: "VALIDATION_ERROR",
          message: "Request body or query is invalid",
          details: err.issues.map((i) => ({ path: i.path.join("."), message: i.message })),
        },
      },
      { status: 400 },
    );
  }
  if (isDuplicate(err)) {
    return Response.json({ error: { code: "CONFLICT", message: "That already exists" } }, { status: 409 });
  }
  console.error("[api] unhandled error", err);
  return Response.json({ error: { code: "INTERNAL", message: "Something went wrong" } }, { status: 500 });
}

type Handler<C> = (req: Request, ctx: C) => Promise<Response>;

/** Wraps a route handler so thrown ApiError / ZodError become JSON error responses. */
export function handle<C>(fn: Handler<C>): Handler<C> {
  return async (req, ctx) => {
    try {
      return await fn(req, ctx);
    } catch (err) {
      unstable_rethrow(err); // let Next's own control-flow errors (prerender bail-out, etc.) through
      return errorResponse(err);
    }
  };
}

export async function readJson<T extends z.ZodType>(req: Request, schema: T): Promise<z.infer<T>> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    throw badRequest("Body must be valid JSON");
  }
  return schema.parse(body);
}

export function readQuery<T extends z.ZodType>(req: Request, schema: T): z.infer<T> {
  const params = Object.fromEntries(new URL(req.url).searchParams);
  return schema.parse(params);
}
