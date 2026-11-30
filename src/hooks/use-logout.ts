"use client";

import { deleteCookie } from "cookies-next";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { KEY_COOKIES } from "@/constant/cookies.constant";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return async () => {
    deleteCookie(KEY_COOKIES.ACCESS_TOKEN, { path: "/" });

    await queryClient.cancelQueries();
    queryClient.clear();

    router.replace("/dang-nhap");
    router.refresh();
  };
}
