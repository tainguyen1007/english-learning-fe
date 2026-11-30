"use client";
import { Search } from "lucide-react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import CourseCard from "./course-card";
import { courseLevelOptions } from "@/constant/course.constant";
import { useDebounce } from "@/hooks/use-debounce";
import { useState } from "react";
import { CourseLevel, CourseStatus, ICourseParams } from "@/types/course";
import { useCourses } from "@/hooks/use-course";
import { Spinner } from "../ui/spinner";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "../ui/empty";
import Image from "next/image";

const ListCourse = () => {
  const [filters, setFilters] = useState<ICourseParams>({
    page: 1,
    limit: 10,
    search: "",
    level: undefined,
    status: CourseStatus.PUBLISHED,
  });

  const debouncedSearch = useDebounce(filters.search, 500);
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

  const { data, isPending } = useCourses({
    ...filters,
    search: debouncedSearch,
  });
  const listCourse = data?.data;
  const handleResetFilters = () => {
    setFilters({
      page: 1,
      limit: 10,
      search: "",
      level: undefined,
      status: CourseStatus.PUBLISHED,
    });
  };
  return (
    <div className="mx-auto my-10 w-full max-w-7xl space-y-10">
      <Card className="min-w-max flex flex-row gap-4 px-5 bg-[#F0E9F7]">
        <div className="relative w-full">
          <Search className="absolute top-2 left-2 text-gray-700 size-4" />
          <Input
            placeholder="Tìm tên khóa học..."
            className="pl-8 border-[#241638] bg-white rounded-sm"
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
          <SelectTrigger className="w-45 border-[#241638] bg-white rounded-sm">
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
        <Button
          type="button"
          className="bg-[#873BFF] px-5 hover:bg-[#27004C]"
          onClick={handleResetFilters}
        >
          Đặt lại
        </Button>
      </Card>
      <div className="grid grid-cols-3 gap-5">
        {listCourse &&
          listCourse.length > 0 &&
          listCourse.map((course) => {
            return <CourseCard key={course._id} course={course} />;
          })}
        <div className="col-span-3">
          {isPending ? (
            <div className=" h-75 flex items-center justify-center">
              <Spinner className="size-10" />
            </div>
          ) : !listCourse?.length ? (
            <Empty>
              <EmptyHeader>
                <EmptyMedia>
                  <Image
                    src={"/images/ic_empty.png"}
                    width={80}
                    height={80}
                    className="size-20 object-cover"
                    alt="nodata"
                  />
                </EmptyMedia>
                <EmptyTitle>Không có khóa học nào</EmptyTitle>
              </EmptyHeader>
            </Empty>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ListCourse;
