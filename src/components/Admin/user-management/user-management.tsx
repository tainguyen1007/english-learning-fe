"use client";
import TablePagination from "@/components/pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Search } from "lucide-react";
import UserDialog from "./user-dialog";
import { useUsers } from "@/hooks/use-users";
import { useState } from "react";
import { IUserParams, UserRole, UserStatus } from "@/types/user";
import { cn } from "cn";
import dayjs from "dayjs";
import { useDebounce } from "@/hooks/use-debounce";

const UserManagement = () => {
  const userRole = [
    { label: "Quản trị viên", value: UserRole.ADMIN },
    { label: "Học viên", value: UserRole.STUDENT },
  ];
  const userStatus = [
    { label: "Hoạt động", value: UserStatus.ACTIVE },
    { label: "Khóa", value: UserStatus.BLOCKED },
  ];
  const [filters, setFilters] = useState<IUserParams>({
    page: 1,
    limit: 10,
    search: "",
    role: undefined,
    status: undefined,
  });

  const debouncedSearch = useDebounce(filters.search, 500);

  const { data, isPending, isFetching, isPlaceholderData, isError } = useUsers({
    ...filters,
    search: debouncedSearch,
  });

  const listUser = data?.data;
  const pagination = data?.pagination;

  const handleFilterChange = <K extends keyof IUserParams>(
    key: K,
    value: IUserParams[K],
  ) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: 1,
    }));
  };

  const handleResetFilters = () => {
    setFilters({
      page: 1,
      limit: 10,
      search: "",
      role: undefined,
      status: undefined,
    });
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({
      ...prev,
      page,
    }));
  };

  return (
    <div className="my-10">
      <div className="flex justify-between gap-10 mb-5">
        <p className="text-2xl font-bold">Quản lý người dùng</p>
        <UserDialog action="create" />
      </div>
      <div className="border rounded-lg">
        <div className="flex p-5 border-b gap-3">
          {/* Search */}
          <div className="relative w-75">
            <Search className="absolute top-2 left-2 text-gray-700 size-4" />

            <Input
              placeholder="Tìm tên người dùng..."
              className="pl-8 bg-white rounded-sm"
              value={filters.search ?? ""}
              onChange={(e) => handleFilterChange("search", e.target.value)}
            />
          </div>
          <Select
            items={userRole}
            value={filters.role ?? ""}
            onValueChange={(value) =>
              handleFilterChange("role", (value as UserRole) ?? undefined)
            }
          >
            <SelectTrigger className="w-50 bg-white rounded-sm">
              <SelectValue placeholder="Tất cả vai trò" />
            </SelectTrigger>

            <SelectContent>
              {userRole.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            items={userStatus}
            value={filters.status ?? ""}
            onValueChange={(value) =>
              handleFilterChange("status", (value as UserStatus) ?? undefined)
            }
          >
            <SelectTrigger className="w-50 bg-white rounded-sm">
              <SelectValue placeholder="Tất cả trạng thái" />
            </SelectTrigger>

            <SelectContent>
              {userStatus.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            type="button"
            className="bg-[#5900C1] px-5 hover:bg-[#5900C1]/80"
            onClick={handleResetFilters}
          >
            Đặt lại
          </Button>
        </div>
        <Table
          className={cn(
            "transition-opacity duration-200",
            isFetching && "opacity-60",
          )}
        >
          <TableHeader>
            <TableRow>
              <TableHead className="p-5">Người dùng</TableHead>
              <TableHead>Vai trò</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Ngày tham gia</TableHead>
              <TableHead>Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listUser &&
              listUser.length > 0 &&
              listUser.map((user) => {
                return (
                  <TableRow key={user._id}>
                    <TableCell className="p-5">
                      <p>{user.fullName}</p>
                    </TableCell>
                    <TableCell>
                      <Badge className="rounded-sm w-25">
                        {user.role === UserRole.ADMIN
                          ? "Quản trị viên"
                          : "Người dùng"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={cn(
                          "rounded-sm w-25",
                          user.status === UserStatus.ACTIVE
                            ? "bg-green-600 "
                            : "bg-red-500",
                        )}
                      >
                        {user.status === UserStatus.BLOCKED
                          ? "Bị khóa"
                          : "Hoạt động"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {dayjs(user.createdAt).format("DD/MM/YYYY")}
                    </TableCell>
                    <TableCell>
                      <UserDialog action="edit" userDetail={user} />
                    </TableCell>
                  </TableRow>
                );
              })}
            {isPending ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10">
                  Đang tải dữ liệu...
                </TableCell>
              </TableRow>
            ) : isError ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10">
                  Không thể tải danh sách người dùng
                </TableCell>
              </TableRow>
            ) : !listUser?.length ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10">
                  Không tìm thấy người dùng
                </TableCell>
              </TableRow>
            ) : null}
          </TableBody>
        </Table>
        {pagination && (
          <div className="w-full border-t p-5">
            <TablePagination
              className="justify-end"
              pagination={pagination}
              onPageChange={handlePageChange}
              disabled={isPlaceholderData}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default UserManagement;
