import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, getSessionSecret, verifySessionToken } from "@/lib/admin/session";

// Admin API routes that must stay reachable without a session.
const PUBLIC_ADMIN_API = new Set(["/api/admin/login", "/api/admin/logout"]);

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Public pages: pass the path to the root layout, which 404s hidden pages before the stream starts
  // (a notFound() in a nested layout would still return 200). Headers set here override client ones.
  if (!pathname.startsWith("/admin") && !pathname.startsWith("/api/admin")) {
    const headers = new Headers(req.headers);
    headers.set("x-pathname", pathname);
    return NextResponse.next({ request: { headers } });
  }

  if (PUBLIC_ADMIN_API.has(pathname)) {
    return NextResponse.next();
  }

  const session = await verifySessionToken(
    req.cookies.get(ADMIN_SESSION_COOKIE)?.value,
    getSessionSecret(),
  );

  if (pathname === "/admin/login") {
    if (session) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin";
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  if (session) {
    return NextResponse.next();
  }

  if (pathname.startsWith("/api/admin")) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = req.nextUrl.clone();
  url.pathname = "/admin/login";
  url.search = "";
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
