import { NextResponse } from "next/server";
import { env } from "@/server/config/env";
import { logger } from "@/server/lib/logger";

const protectedPrefixes = ["/dashboard", "/analysis", "/members", "/admin"];
const authPages = ["/login", "/register"];

export function middleware(request) {
  const session = request.cookies.get(env.auth.cookieName)?.value;
  const { pathname } = request.nextUrl;

  if (protectedPrefixes.some((prefix) => pathname.startsWith(prefix)) && !session) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("from", pathname);
    logger.info("middleware.redirect.unauthenticated", { pathname });
    return NextResponse.redirect(loginUrl);
  }

  if (authPages.some((path) => pathname.startsWith(path)) && session) {
    logger.info("middleware.redirect.authenticated", { pathname });
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/analysis/:path*", "/members/:path*", "/admin/:path*", "/login", "/register"],
};
