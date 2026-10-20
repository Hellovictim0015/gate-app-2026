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
  if (signedIn && onLogin) return NextResponse.redirect(new URL("/admin", req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/admin", "/admin/:path*"] };
