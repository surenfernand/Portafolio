import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isMaintenanceMode } from "@/lib/maintenance";

function isBypassed(pathname: string): boolean {
  if (pathname === "/maintenance") return true;
  if (pathname === "/healthz") return true;
  if (pathname.startsWith("/_next")) return true;
  if (pathname === "/icon.png" || pathname === "/apple-icon.png") return true;
  if (/\.(?:png|jpg|jpeg|webp|gif|svg|ico|woff2?)$/i.test(pathname)) return true;
  return false;
}

export function middleware(request: NextRequest) {
  if (!isMaintenanceMode()) {
    return NextResponse.next();
  }

  const { pathname } = request.nextUrl;
  if (isBypassed(pathname)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = "/maintenance";
  url.search = "";
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};