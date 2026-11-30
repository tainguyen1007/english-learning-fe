"use client";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Button } from "./ui/button";
import { SIDE_BAR_ITEM } from "@/constant/sidebar.constant";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "cn";

import { useLogout } from "@/hooks/use-logout";

export function AppSidebar() {
  const pathName = usePathname();
  const isCurrentUrl = (url: string) => {
    return pathName.startsWith(url);
  };
  const isAdminRoute = pathName.startsWith("/admin");
  const logout = useLogout();

  return (
    <Sidebar>
      <SidebarHeader>
        <Link href="/">
          <p className="text-2xl font-bold text-[#5900C1] text-center">
            English nest.
          </p>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>
            {isAdminRoute ? "Quản lý" : "Góc học tập"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {SIDE_BAR_ITEM.filter((item) =>
              isAdminRoute ? item.isAdmin : !item.isAdmin,
            ).map((item, index) => {
              return (
                <Link href={item.url} key={index} className="mb-4">
                  <SidebarMenuButton
                    className={cn(
                      "p-5 cursor-pointer my-2",
                      isCurrentUrl(item.url)
                        ? "bg-[#5900C1] hover:bg-[#5900C1] hover:text-white text-white"
                        : "hover:bg-gray-200",
                    )}
                  >
                    <item.icon /> {item.title}
                  </SidebarMenuButton>
                </Link>
              );
            })}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <Button
          variant="destructive"
          className={"cursor-pointer"}
          onClick={logout}
        >
          Đăng xuất
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
