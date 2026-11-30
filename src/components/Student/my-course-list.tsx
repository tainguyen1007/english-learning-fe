"use client";
import { useMyCourses } from "@/hooks/use-course";
import CourseCard from "../Course/course-card";
import { Input } from "../ui/input";
import MyCourseCard from "../Course/my-course-card";

const MyCourseList = () => {
  const { data } = useMyCourses();
  const listCourse = data?.data;
  return (
    <div className="py-10 space-y-5">
      <p className="text-xl text-[#23085A] fond-bold">Khóa học của tôi</p>
      {/* <div className="flex justify-end gap-10">
        <Input
          placeholder="Tìm khóa học..."
          className="max-w-50 border-[#241638] bg-white rounded-sm"
        />
      </div> */}
      <div className="grid grid-cols-3 gap-5">
        {listCourse &&
          listCourse.length > 0 &&
          listCourse.map((course, index) => {
            return <MyCourseCard key={index} course={course.course} />;
          })}
      </div>
    </div>
  );
};

export default MyCourseList;
