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
import { useMe } from "@/hooks/use-me";
import { Skeleton } from "@/components/ui/skeleton";
import { UserRole } from "@/types/user";

function DashboardLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const isLearningURL =
    pathname === "/hoc-vien/learning" ||
    pathname.startsWith("/hoc-vien/learning/");

  return (
    <SidebarProvider>
      {isLearningURL ? (
        <div className="flex h-dvh w-full flex-col overflow-hidden">
          <div className="shrink-0">
            <PageHeadBar backButton />
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-[300px_minmax(0,1fr)]">
            <LearningSidebar />

            <main className="min-h-0 min-w-0 overflow-y-auto">
              <div className="mx-auto w-full max-w-400">{children}</div>
            </main>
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
  const { data: user, isPending } = useMe();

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
      {isPending ? (
        <div className="flex w-fit items-center gap-4">
          <Skeleton className="size-10  rounded-full" />
          <div className="grid gap-2">
            <Skeleton className="h-4 w-37.5" />
            <Skeleton className="h-4 w-25" />
          </div>
        </div>
      ) : (
        <Link
          href={
            user?.role === UserRole.ADMIN
              ? "/admin/thong-tin-ca-nhan"
              : "/hoc-vien/thong-tin-ca-nhan"
          }
        >
          <div className="flex cursor-pointer items-center gap-3">
            <Avatar className="size-10">
              {user?.avatar && <AvatarImage src={user?.avatar.url} />}
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
            <div>
              <p>{user?.fullName}</p>
              <p>
                {user?.role === UserRole.ADMIN ? "Quản trị viên" : "Học viên"}
              </p>
            </div>
          </div>
        </Link>
      )}
    </div>
  );
};
