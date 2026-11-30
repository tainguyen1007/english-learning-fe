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
import {
  COURSE_STATUS_CONFIG,
  courseLevelOptions,
  courseStatusOptions,
} from "@/constant/course.constant";
import { getErrorMessage } from "@/helpers/get-error-message";
import { useCourses, useDeleteCourse } from "@/hooks/use-course";
import { useDebounce } from "@/hooks/use-debounce";
import { CourseLevel, CourseStatus, ICourseParams } from "@/types/course";
import { cn } from "cn";
import dayjs from "dayjs";
import { Pen, Plus, Search, X } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import DeleteAlertDialog from "../delete-alert-dialog";

const CourseManagement = () => {
  const router = useRouter();
  const [filters, setFilters] = useState<ICourseParams>({
    page: 1,
    limit: 10,
    search: "",
    level: undefined,
    status: undefined,
  });

  const debouncedSearch = useDebounce(filters.search, 500);

  const { data, isPending, isPlaceholderData, isError } = useCourses({
    ...filters,
    search: debouncedSearch,
  });
  const deleteCourse = useDeleteCourse();
  const listCourse = data?.data;
  const pagination = data?.pagination;

  const handleFilterChange = <K extends keyof ICourseParams>(
    key: K,
    value: ICourseParams[K],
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
      level: undefined,
      status: undefined,
    });
  };

  const handlePageChange = (page: number) => {
    setFilters((prev) => ({
      ...prev,
      page,
    }));
  };

  const handleDeleteCourse = (courseId: string) => {
    deleteCourse.mutate(courseId, {
      onSuccess: () => {
        toast.success("Xóa khóa học thành công");
      },

      onError: (error) => {
        toast.error(getErrorMessage(error, "Xóa khóa học thất bại"));
      },
    });
  };

  return (
    <div className="my-10">
      <div className="flex justify-between gap-10 mb-5">
        <p className="text-2xl font-bold">Quản lý khóa học</p>
        <Link href="/admin/quan-ly-khoa-hoc/tao-moi">
          <Button className="p-5 cursor-pointer bg-[#5900C1] hover:bg-[#5900C1]/80">
            <Plus />
            Tạo khóa học
          </Button>
        </Link>
      </div>
      <div className="border rounded-lg">
        <div className="flex p-5 border-b gap-3">
          <div className="relative w-75">
            <Search className="absolute top-2 left-2 text-gray-700 size-4" />
            <Input
              placeholder="Tìm tên khóa học..."
              className="pl-8  bg-white rounded-sm"
              value={filters.search ?? ""}
              onChange={(e) => handleFilterChange("search", e.target.value)}
            />
          </div>
          <Select
            items={courseLevelOptions}
            value={filters.level ?? ""}
            onValueChange={(value) =>
              handleFilterChange("level", (value as CourseLevel) ?? undefined)
            }
          >
            <SelectTrigger className="w-50  bg-white rounded-sm">
              <SelectValue placeholder="Tất cả trình độ" />
            </SelectTrigger>
            <SelectContent>
              {courseLevelOptions.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select
            items={courseStatusOptions}
            value={filters.status ?? ""}
            onValueChange={(value) =>
              handleFilterChange("status", (value as CourseStatus) ?? undefined)
            }
          >
            <SelectTrigger className="w-50  bg-white ">
              <SelectValue placeholder="Tất cả trạng thái" />
            </SelectTrigger>
            <SelectContent>
              {courseStatusOptions.map((item) => (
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
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="p-5">Khóa học</TableHead>
              <TableHead>Trình độ</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Cập nhật</TableHead>
              <TableHead>Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {listCourse &&
              listCourse.length > 0 &&
              listCourse?.map((course) => {
                return (
                  <TableRow key={course._id}>
                    <TableCell className="p-5">
                      <p>{course.title}</p>
                    </TableCell>
                    <TableCell>
                      <Badge className="rounded-sm bg-[#5900C1]">
                        {course.level}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        className={cn("rounded-sm w-25")}
                        variant={
                          CourseStatus.DRAFT
                            ? "pending"
                            : CourseStatus.PUBLISHED
                              ? "active"
                              : "destructive"
                        }
                      >
                        {COURSE_STATUS_CONFIG[course.status].label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {dayjs(course.createdAt).format("DD/MM/YYYY")}
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-3 items-center">
                        <Pen
                          className="cursor-pointer"
                          onClick={() =>
                            router.push(
                              `/admin/quan-ly-khoa-hoc/${course.slug}`,
                            )
                          }
                          size={20}
                        />
                        <DeleteAlertDialog
                          handleDelete={() => handleDeleteCourse(course._id)}
                        />
                      </div>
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
                  Không thể tải danh sách khóa học
                </TableCell>
              </TableRow>
            ) : !listCourse?.length ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-10">
                  Không tìm thấy khóa học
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

export default CourseManagement;
