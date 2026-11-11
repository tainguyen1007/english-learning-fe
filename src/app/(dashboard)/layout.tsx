"use client";

import { Suspense } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LearningSidebar from "@/components/Learning/learning-sidebar";
import { ArrowLeft } from "lucide-react";
import { cn } from "cn";

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isLearningURL =
    pathname === "/hoc-vien/learning" ||
    pathname.startsWith("/hoc-vien/learning/");

  return (
    <SidebarProvider>
      {isLearningURL ? (
        <div className="w-full flex min-h-screen flex-col">
          <PageHeadBar backButton />
          <div className="grid grid-cols-[300px_minmax(0,1fr)] h-full">
            <LearningSidebar />
            <div className="mx-auto max-w-400">{children}</div>
          </div>
        </div>
      ) : (
        <>
          <AppSidebar />
          <div className="w-full">
            <PageHeadBar />
            <div className="mx-auto max-w-400">{children}</div>
          </div>
        </>
      )}
    </SidebarProvider>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={null}>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </Suspense>
  );
}

const PageHeadBar = ({ backButton = false }: { backButton?: boolean }) => {
  return (
    <div
      className={cn(
        "flex justify-end border-b p-5",
        backButton && "justify-between items-center",
      )}
    >
      {backButton && (
        <Link href="/hoc-vien/khoa-hoc-cua-toi">
          <ArrowLeft className="cursor-pointer" />
        </Link>
      )}
      <Link href="/hoc-vien/thong-tin-ca-nhan">
        <div className="flex cursor-pointer items-center gap-3">
          <Avatar className="size-10">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <p>Tài Nguyễn</p>
        </div>
      </Link>
    </div>
  );
};
