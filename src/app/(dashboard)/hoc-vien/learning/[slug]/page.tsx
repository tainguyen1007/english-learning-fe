"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useCourseDetail, useCourseProgress } from "@/hooks/use-course";

export default function LearningPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const courseQuery = useCourseDetail(slug);

  const courseId = courseQuery.data?._id;
  const progressQuery = useCourseProgress(courseId || "");

  const nextLessonId = progressQuery.data?.nextLessonId;

  useEffect(() => {
    if (progressQuery.isSuccess && !progressQuery.isFetching && nextLessonId) {
      router.replace(`/hoc-vien/learning/${slug}/${nextLessonId}`);
    }
  }, [
    progressQuery.isSuccess,
    progressQuery.isFetching,
    nextLessonId,
    slug,
    router,
  ]);

  if (courseQuery.isError || progressQuery.isError) {
    return <p>Không thể tải thông tin học tập.</p>;
  }

  if (progressQuery.isSuccess && !progressQuery.isFetching) {
    if (progressQuery.data.totalLessons === 0) {
      return <p>Khóa học chưa có bài học nào.</p>;
    }

    if (!nextLessonId) {
      return <p>Bạn đã hoàn thành tất cả bài học trong khóa học!</p>;
    }
  }

  return <p>Đang mở bài học...</p>;
}
