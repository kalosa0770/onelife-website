import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const host = req.headers.get("host") || "";
  const { pathname } = req.nextUrl;

  if (host.startsWith("impex.onelife.co.zm")) {
    if (
      pathname.startsWith("/_next") ||
      pathname.startsWith("/api") ||
      pathname.startsWith("/images") ||
      pathname === "/favicon.ico"
    ) {
      return NextResponse.next();
    }

    if (pathname === "/events/impex" || pathname.startsWith("/events/impex/")) {
      return NextResponse.next();
    }

    const url = req.nextUrl.clone();
    url.pathname = pathname === "/" ? "/events/impex" : `/events/impex${pathname}`;
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}