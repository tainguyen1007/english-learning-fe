import CourseDetail from "@/components/Course/course-detail";
import { Suspense } from "react";

const CourseDetailPage = () => {
  return (
    <Suspense fallback={<div>Đang tải khóa học...</div>}>
      <CourseDetail />
    </Suspense>
  );
};

export default CourseDetailPage;
