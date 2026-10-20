import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import { unauthorized } from "@/lib/api/http";

const ISSUER = "prashn-api";
const AUDIENCE = "prashn-app";

const secret = () => new TextEncoder().encode(env().JWT_SECRET);

export async function signAppToken(userId: string): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(env().JWT_EXPIRES_IN)
    .sign(secret());
}

/** Reads `Authorization: Bearer <jwt>` and returns the user, or throws 401. */
export async function requireUser(req: Request) {
  const header = req.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(header);
  if (!match) throw unauthorized();

  let userId: string | undefined;
  try {
    const { payload } = await jwtVerify(match[1], secret(), {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: ["HS256"],
    });
    userId = payload.sub;
  } catch {
    throw unauthorized("Token is invalid or expired");
  }
  if (!userId) throw unauthorized("Token is invalid or expired");

  const user = await db.user.findUnique({ where: { id: userId } });
  if (!user) throw unauthorized("Account no longer exists");
  return user;
}
