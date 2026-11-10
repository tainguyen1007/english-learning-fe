"use client";
import { Button } from "../ui/button";
import Link from "next/link";

const HomeHeader = () => {
  return (
    <div className="border-b bg-[#27004C]">
      <div className="max-w-400 mx-auto flex items-center justify-between p-5 text-white">
        <Link href="/">
          <h1 className="font-bold text-3xl text-white cursor-pointer">
            english nest
          </h1>
        </Link>
        <div className="flex gap-10 font-bold text-lg">
          <p className="cursor-pointer">Tài liệu miễn phí</p>
          <p className="cursor-pointer">Khóa học</p>
          <p className="cursor-pointer">Lộ trình học</p>
        </div>
        <div className="flex gap-4 items-center">
          <Link href="/dang-nhap">
            <Button
              variant="ghost"
              className="font-bold text-lg p-5 hover:bg-transparent hover:text-white cursor-pointer"
            >
              Đăng nhập
            </Button>
          </Link>
          <Link href="/dang-ky">
            <Button className="bg-[#5900C1] font-bold text-lg p-5 cursor-pointer hover:bg-[#5900C1]/90">
              Đăng ký
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomeHeader;
