import { type NextRequest, NextResponse } from "next/server";
import { SESSION_COOKIE, sessionCookieOptions } from "@/server/auth/cookies";

const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * 1. Rejects cross-origin state-changing requests to route handlers (server actions do their own origin check).
 * 2. Forwards the requested path (x-request-path) for post-login redirects.
 * 3. Extends the session cookie on navigation so active users stay signed in (the database expiry is renewed
 *    separately in validateSessionToken).
 */
export function proxy(request: NextRequest) {
  const { method, nextUrl } = request;

  if (method !== "GET" && method !== "HEAD" && nextUrl.pathname.startsWith("/api/")) {
    const origin = request.headers.get("origin");
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    if (!origin || !host || new URL(origin).host !== host) {
      return NextResponse.json({ error: "Cross-origin request rejected." }, { status: 403 });
    }
  }

  // Forward the requested path so server components can send signed-out users back here after login.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-request-path", nextUrl.pathname + nextUrl.search);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  if (method === "GET" && token) {
    response.cookies.set(SESSION_COOKIE, token, sessionCookieOptions(new Date(Date.now() + THIRTY_DAYS_MS)));
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp|ico|css|js)$).*)"],
};
