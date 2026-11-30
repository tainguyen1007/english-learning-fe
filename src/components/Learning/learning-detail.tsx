"use client";
import {
  useCompleteLesson,
  useCourseDetail,
  useLessonDetail,
} from "@/hooks/use-course";
import { useParams } from "next/navigation";
import { useEffect } from "react";

const LearningDetail = () => {
  const { slug, id } = useParams<{ slug: string; id: string }>();
  const { data: lesson, isPending } = useLessonDetail(id);
  const { data: course } = useCourseDetail(slug);
  const completeLesson = useCompleteLesson(course?._id || "");

  useEffect(() => {
    if (lesson && !isPending) {
      completeLesson.mutate(
        { id },
        {
          onSuccess: () => {
            console.log("thành công");
          },
        },
      );
    }
  }, [lesson]);

  return isPending ? (
    <></>
  ) : (
    <div className="p-10">
      <p className="text-2xl mb-10">{lesson?.title}</p>
      <div dangerouslySetInnerHTML={{ __html: lesson?.content || "" }}></div>
    </div>
  );
};

export default LearningDetail;
