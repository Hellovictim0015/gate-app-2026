import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifyAdminToken } from "@/lib/auth/admin-token";

// Optimistic redirect only. The real check is requireAdmin() in every page, action and route.
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const signedIn = !!(await verifyAdminToken(req.cookies.get(ADMIN_COOKIE)?.value));
  const onLogin = pathname === "/admin/login";

  if (!signedIn && !onLogin) {
    const url = new URL("/admin/login", req.url);
    if (pathname !== "/admin") url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }
  // The login page stays reachable with a cookie: its admin may no longer exist (deleted, or the
  // database was reset), and bouncing to /admin would loop back here via requireAdmin().
  return NextResponse.next();
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
