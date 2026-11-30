import { NextRequest, NextResponse } from "next/server";
import { KEY_COOKIES } from "./constant/cookies.constant";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(KEY_COOKIES.ACCESS_TOKEN)?.value;

  const redirect = (path: string) =>
    NextResponse.redirect(new URL(path, request.url));

  if (!token) return redirect("/dang-nhap");

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/users/me`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      },
    );

    if (response.status === 401) {
      return redirect("/dang-nhap");
    }

    if (!response.ok) {
      return new NextResponse("Không thể xác thực người dùng", {
        status: 503,
      });
    }

    const { data: user } = await response.json();

    if (user?.role !== "admin" && user?.role !== "student") {
      return new NextResponse("Bạn không có quyền truy cập", {
        status: 403,
      });
    }

    const isAdminRoute =
      pathname === "/admin" || pathname.startsWith("/admin/");

    if (isAdminRoute && user.role !== "admin") {
      return redirect("/hoc-vien");
    }

    if (!isAdminRoute && user.role === "admin") {
      return redirect("/admin");
    }

    return NextResponse.next();
  } catch {
    return new NextResponse("Dịch vụ xác thực tạm thời không khả dụng", {
      status: 503,
    });
  }
}

export const config = {
  matcher: ["/admin/:path*", "/hoc-vien/:path*"],
};
