"use client";
import { useMe } from "@/hooks/use-me";
import { Button } from "../ui/button";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserRole } from "@/types/user";
import { useLogout } from "@/hooks/use-logout";

const HomeHeader = () => {
  const { data: user } = useMe();
  const logout = useLogout();

  return (
    <div className="border-b bg-[#5900C1]">
      <div className="max-w-400 mx-auto flex items-center justify-between p-5 text-white">
        <Link href="/">
          <h1 className="font-bold text-3xl text-white cursor-pointer">
            English Nest.
          </h1>
        </Link>
        <div className="flex gap-10 font-bold text-lg">
          <p className="cursor-pointer">Tài liệu miễn phí</p>
          <Link href="/khoa-hoc">
            <p className="cursor-pointer">Khóa học</p>
          </Link>
          <p className="cursor-pointer">Lộ trình học</p>
        </div>
        <div className="flex gap-4 items-center">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger
                className="cursor-pointer"
                render={
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="size-10">
                      {user?.avatar && <AvatarImage src={user?.avatar.url} />}
                      <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                  </Button>
                }
              />
              <DropdownMenuContent className="w-32">
                <DropdownMenuGroup>
                  <Link
                    href={
                      user.role === UserRole.ADMIN
                        ? "/admin/thong-tin-ca-nhan"
                        : "/hoc-vien/thong-tin-ca-nhan"
                    }
                  >
                    <DropdownMenuItem className="cursor-pointer">
                      {user.role === UserRole.ADMIN
                        ? "Trang quản trị"
                        : "Trang cá nhân"}
                    </DropdownMenuItem>
                  </Link>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    variant="destructive"
                    className="cursor-pointer"
                    onClick={logout}
                  >
                    Đăng xuất
                  </DropdownMenuItem>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Link href="/dang-nhap">
                <Button
                  variant="ghost"
                  className="font-bold text-lg p-5 hover:bg-transparent hover:text-white cursor-pointer"
                >
                  Đăng nhập
                </Button>
              </Link>
              <Link href="/dang-ky">
                <Button className="bg-[#873BFF] font-bold text-lg p-5 cursor-pointer hover:bg-[#27004C]">
                  Đăng ký
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomeHeader;
