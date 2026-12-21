import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") || "").split(":")[0].toLowerCase();
  const proto = request.headers.get("x-forwarded-proto");
  const { pathname } = request.nextUrl;

  if (host === "naviqbharat.com" || (host === "www.naviqbharat.com" && proto === "http")) {
    const url = request.nextUrl.clone();
    url.host = "www.naviqbharat.com";
    url.protocol = "https:";
    url.port = "";
    return NextResponse.redirect(url, 301);
  }

  // Normalize uppercase URLs (e.g. /About, /vltd/Rajasthan) to lowercase so they
  // 301-redirect instead of 404ing. Skip /live/ tokens, /api/, and static files.
  if (
    /[A-Z]/.test(pathname) &&
    !pathname.startsWith("/live/") &&
    !pathname.startsWith("/api/") &&
    !/\.[a-z0-9]+$/i.test(pathname)
  ) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.toLowerCase();
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};
