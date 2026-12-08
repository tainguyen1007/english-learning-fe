"use client";
import Image from "next/image";
import { Button } from "../ui/button";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { useRouter } from "next/navigation";
import { useCourses } from "@/hooks/use-course";
import { CourseLevel, CourseStatus, ICourseParams } from "@/types/course";
import { useState } from "react";
import { courseLevelOptions } from "@/constant/course.constant";
import { Spinner } from "../ui/spinner";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "../ui/empty";
import Link from "next/link";

const HomePage = () => {
  const [filters, setFilters] = useState<ICourseParams>({
    page: 1,
    limit: 5,
    level: CourseLevel.A1,
    status: CourseStatus.PUBLISHED,
  });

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

  const { data, isPending } = useCourses(filters);
  const listCourse = data?.data;

  const featMockData = [
    {
      thumbnail: "/images/feat-1.png",
      title: "Tài liệu học miễn phí",
      content:
        "Luyện tập tiếng Anh hằng ngày bằng tài liệu được cung cấp miễn phí",
    },
    {
      thumbnail: "/images/feat-2.png",
      title: "Các khóa học đa dạng",
      content: "Đầy đủ các khóa học tùy thuộc theo nhu cầu của bạn",
    },
    {
      thumbnail: "/images/feat-3.png",
      title: "Lộ trình học rõ ràng",
      content: "Cung cấp lộ trình học rõ ràng để nâng cao trình độ tiếng Anh",
    },
  ];

  const router = useRouter();

  return (
    <div className="mx-auto max-w-400 space-y-10">
      <section className="max-w-7xl mx-auto grid grid-cols-2 gap-10">
        <div className="w-full flex flex-col justify-center">
          <div className="text-6xl font-bold text-[#23085A]">
            <p>Tiếng Anh tốt hơn</p>
            <p>Tự tin hơn mỗi ngày</p>
          </div>
          <p className="max-w-4/6 text-sm my-6 text-[#23085A]">
            Không cần vội vàng, chỉ cần bắt đầu. Khám phá các khóa học phù hợp
            với trình độ và xây dựng sự tự tin qua từng bài học nhỏ.
          </p>
          <Link href="/khoa-hoc">
            <Button className="w-fit bg-[#5900C1] p-5 cursor-pointer hover:bg-[#5900C1]/90">
              Khám phá khóa học
            </Button>
          </Link>
        </div>
        <Image
          src="/images/home-banner.png"
          alt="Homepage"
          width={600}
          height={400}
          loading="eager"
        />
      </section>
      <section className="w-full flex flex-col items-center space-y-5  ">
        <h3 className="text-3xl text-[#23085A] font-bold">Các khóa học</h3>
        <p className="text-[#27004C]">
          Lựa chọn các khóa học phù hợp với nhu cầu của bạn
        </p>
        <Tabs
          value={filters.level ?? CourseLevel.A1}
          onValueChange={(value) =>
            handleFilterChange("level", (value as CourseLevel) ?? undefined)
          }
        >
          <TabsList variant="line">
            {courseLevelOptions.map((item, index) => {
              return (
                <TabsTrigger
                  className="w-50 cursor-pointer p-5 data-active:text-[#5900C1] data-active:after:bg-[#5900C1] hover:text-[#5900C1]"
                  key={index}
                  value={item.value}
                >
                  {item.label}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
        <Carousel opts={{ align: "start" }} className="w-full py-10">
          {isPending ? (
            <div
              className="flex min-h-90 w-full items-center justify-center"
              role="status"
            >
              <Spinner className="size-8" />
            </div>
          ) : !listCourse?.length ? (
            <Empty className="min-h-90">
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
          ) : (
            <>
              <CarouselContent className="py-2.5">
                {listCourse.map((course) => (
                  <CarouselItem
                    key={course._id}
                    className="basis-1/2 lg:basis-1/3"
                  >
                    <Link href={`/khoa-hoc/${course.slug}`}>
                      <Card className="cursor-pointer py-0">
                        <CardHeader className="px-0">
                          <div className="relative h-50 w-full">
                            <Image
                              src={
                                course.thumbnail && course.thumbnail.url
                                  ? course.thumbnail.url
                                  : "/images/no_images.jpg"
                              }
                              alt={course.title}
                              className="object-cover"
                              fill
                            />
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-2">
                          <CardTitle>{course.title}</CardTitle>
                          <CardDescription className="h-10 line-clamp-2">
                            {course.description}
                          </CardDescription>
                        </CardContent>

                        <CardFooter>
                          <p>
                            {course.totalSections} chương -{" "}
                            {course.totalLessons} bài học
                          </p>
                        </CardFooter>
                      </Card>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>

              <CarouselPrevious />
              <CarouselNext />
            </>
          )}
        </Carousel>
      </section>
      <section className="flex flex-col items-center">
        <h3 className="text-3xl text-[#23085A] font-bold">
          Các lợi ích khi tham gia
        </h3>
        <div className="grid grid-cols-3 gap-5 mt-10">
          {featMockData.map((item, index) => {
            return (
              <div key={index}>
                <div className="w-full h-75 relative">
                  <Image
                    src={item.thumbnail}
                    fill
                    alt="feature"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-[#23085A] text-3xl my-5 font-bold">
                  {item.title}
                </h3>
                <p className="text-[#27004C] text-lg">{item.content}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="max-w-7xl mx-auto w-full mb-10">
        <Card className="flex-row flex items-center justify-between p-10 bg-[#5900C1]">
          <div className="text-white">
            <p className="text-xl font-bold">Trở thành hội viên ngay hôm nay</p>
            <p className="text-[#D4C3E8]">Để học tiếng Anh tốt hơn</p>
          </div>
          <Button
            className=" bg-[#873BFF] font-bold text-xl p-6 cursor-pointer hover:bg-[#27004C]"
            onClick={() => router.push("/dang-ky")}
          >
            Đăng ký ngay
          </Button>
        </Card>
      </section>
    </div>
  );
};

export default HomePage;
