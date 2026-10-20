import { SignJWT, jwtVerify } from "jose";

// No server-only/db imports: proxy.ts uses this too.

export const ADMIN_COOKIE = "prashn_admin";
export const ADMIN_SESSION_HOURS = 12;

const AUDIENCE = "prashn-admin";
const secret = () => new TextEncoder().encode(process.env.ADMIN_SESSION_SECRET ?? "");

export async function signAdminToken(adminId: string) {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(adminId)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${ADMIN_SESSION_HOURS}h`)
    .sign(secret());
}

/** Returns the admin id, or null if the token is missing, forged or expired. */
export async function verifyAdminToken(token: string | undefined): Promise<string | null> {
  if (!token || !process.env.ADMIN_SESSION_SECRET) return null;
  try {
    const { payload } = await jwtVerify(token, secret(), { audience: AUDIENCE, algorithms: ["HS256"] });
    return payload.sub ?? null;
  } catch {
    return null;
  }
}
