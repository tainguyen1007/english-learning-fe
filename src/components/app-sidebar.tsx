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
import { deleteCookie } from "cookies-next";
import { KEY_COOKIES } from "@/constant/cookies.constant";

export function AppSidebar() {
  const pathName = usePathname();
  const router = useRouter();
  const isCurrentUrl = (url: string) => {
    return pathName.startsWith(url);
  };
  const isAdminRoute = pathName.startsWith("/admin");
  const handleLogOut = () => {
    deleteCookie(KEY_COOKIES.ACCESS_TOKEN);
    router.push("/");
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <p className="text-2xl font-bold text-[#5900C1] text-center">
          english nest.
        </p>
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
          onClick={handleLogOut}
        >
          Đăng xuất
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
