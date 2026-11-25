import { NextRequest, NextResponse } from "next/server";
import { KEY_COOKIES } from "./constant/cookies.constant";

export function middleware(request: NextRequest) {
  const accessToken = request.cookies.get(KEY_COOKIES.ACCESS_TOKEN)?.value;

  const { pathname } = request.nextUrl;

  if (!accessToken) {
    return NextResponse.redirect(new URL("/dang-nhap", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/hoc-vien/:path*", "/admin/:path*"],
};
