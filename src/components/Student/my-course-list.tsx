"use client";
import { useMyCourses } from "@/hooks/use-course";
import MyCourseCard from "../Course/my-course-card";
import { Empty, EmptyHeader, EmptyMedia, EmptyTitle } from "../ui/empty";
import Image from "next/image";

const MyCourseList = () => {
  const { data } = useMyCourses();
  const listCourse = data?.data;
  return (
    <div className="py-10 space-y-5">
      <p className="text-xl text-[#23085A] fond-bold">Khóa học của tôi</p>
      <div className="grid grid-cols-3 gap-5">
        {listCourse &&
          listCourse.length > 0 &&
          listCourse.map((course, index) => {
            return <MyCourseCard key={index} course={course.course} />;
          })}
        {!listCourse?.length && (
          <Empty className="min-h-90 col-span-3">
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
        )}
      </div>
    </div>
  );
};

export default MyCourseList;
