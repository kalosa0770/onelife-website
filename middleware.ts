import { NextRequest, NextResponse } from "next/server";

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") || "").toLowerCase();
  const { pathname, search } = req.nextUrl;

  // 1. Already on impex subdomain -> internally rewrite to /events/impex
  if (host.startsWith("impex.onelife.co.zm")) {
    if (
      pathname.startsWith("/_next") ||
      pathname.startsWith("/api") ||
      pathname.startsWith("/images") ||
      pathname === "/favicon.ico" ||
      pathname === "/events/impex" ||
      pathname.startsWith("/events/impex/")
    ) {
      return NextResponse.next();
    }

    const url = req.nextUrl.clone();
    url.pathname = pathname === "/" ? "/events/impex" : `/events/impex${pathname}`;
    return NextResponse.rewrite(url);
  }

  // 2. On main domain visiting /events/impex -> redirect to subdomain
  if (
    (host.startsWith("onelife.co.zm") || host.startsWith("www.onelife.co.zm")) &&
    (pathname === "/events/impex" || pathname.startsWith("/events/impex/"))
  ) {
    const subPath = pathname.replace(/^\/events\/impex/, "") || "/";
    return NextResponse.redirect(
      `https://impex.onelife.co.zm${subPath}${search}`,
      308
    );
  }

  return NextResponse.next();
}