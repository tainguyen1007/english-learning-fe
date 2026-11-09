"use client";

import { useRouter } from "next/navigation";
import { Button } from "../ui/button";

const HomeHeader = () => {
  const router = useRouter();
  const handleLogin = () => {
    router.push("/dang-nhap");
  };

  const handleRegister = () => {
    router.push("/dang-ky");
  };
  return (
    <div className="flex justify-between p-5 border-b">
      <h1 className="font-bold text-3xl">Logo</h1>
      <div className="flex gap-4 items-center">
        <Button variant="outline" onClick={() => handleLogin()}>
          Đăng nhập
        </Button>
        <Button onClick={handleRegister}>Đăng ký</Button>
      </div>
    </div>
  );
};

export default HomeHeader;
