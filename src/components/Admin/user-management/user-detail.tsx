"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import EnrollDialog from "../enroll-management/enroll-dialog";
import { Badge } from "@/components/ui/badge";
import UserDialog from "./user-dialog";

const UserDetail = () => {
  const router = useRouter();
  return (
    <div className="my-10">
      <div className="mb-5 items-center flex gap-3">
        <ArrowLeft className="cursor-pointer" onClick={() => router.back()} />
        <p className="text-2xl font-bold ">Hồ sơ người dùng</p>
      </div>
      <div className="border p-5 rounded-lg">
        <div className="flex cursor-pointer items-center gap-3">
          <Avatar className="size-10">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <div>
            <div className="flex gap-2">
              <p>Tài Nguyễn</p>
              <UserDialog action="edit" />
            </div>
            <p>tainguyen@gmail.com</p>
          </div>
        </div>
        <Separator className="my-5" />
        <div className="flex items-center justify-between mb-5">
          <p className="text-xl">Khóa học đã đăng ký</p>
          <EnrollDialog />
        </div>
        <div className="flex justify-between items-center">
          <div className="flex cursor-pointer items-center gap-3">
            <Avatar className="size-10">
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div>
              <p>Tiếng anh</p>
              <p>Đăng ký ngày 11/11/2026 - Tiến độ 100%</p>
            </div>
          </div>
          <Badge>Hoàn thành</Badge>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
