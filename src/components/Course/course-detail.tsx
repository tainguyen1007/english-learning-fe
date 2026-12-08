"use client";
import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { useParams } from "next/navigation";
import { useCourseDetail, useEnroll } from "@/hooks/use-course";
import { Spinner } from "../ui/spinner";

import { useRouter } from "next/navigation";
import { useMe } from "@/hooks/use-me";
import { toast } from "sonner";
import { getErrorMessage } from "@/helpers/get-error-message";
import { useState } from "react";

const CourseDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { data: course, isPending } = useCourseDetail(slug);
  const { data: user } = useMe();
  const enroll = useEnroll();
  const isLogin = user;
  const courseInfoClass = "flex justify-between text-[#23085A]";
  const handleEnroll = () => {
    if (!course) return;
    if (!isLogin) router.push("/dang-nhap");
    else
      enroll.mutate(
        { courseId: course?._id, userId: user._id },
        {
          onSuccess: () => {
            toast.success("Đăng ký thành công");
            router.push("/hoc-vien/khoa-hoc-cua-toi");
          },

          onError: (error) => {
            toast.error(getErrorMessage(error, "Đăng ký thất bại"));
          },

          onSettled: () => setLoading(false),
        },
      );
  };

  return isPending ? (
    <div className="flex h-100 justify-center items-center">
      <Spinner className="size-10" />
    </div>
  ) : (
    <div className="grid grid-cols-6 gap-20">
      <div className="col-span-4">
        <p className="text-3xl font-bold text-[#23085A] my-4">
          {course?.title}
        </p>
        <p className="text-[#23085A] my-4">{course?.description}</p>
        <Card className="p-5">
          <p className="text-[#23085A] text-xl font-semibold">
            Nội dung khóa học
          </p>
          <p className="text-[#27004C]">
            {course?.totalSections ?? 1} chương - {course?.totalLessons ?? 1}{" "}
            bài học
          </p>
          <Accordion className="w-full" multiple>
            {course?.curriculum.map((section, index) => {
              return (
                <AccordionItem value={section} key={index}>
                  <AccordionTrigger className="text-[#23085A]">
                    Chương {section.position}: {section.title}
                  </AccordionTrigger>
                  <AccordionContent>
                    {section.lessons.map((lesson, index) => {
                      return (
                        <p key={index} className="text-[#27004C]">
                          Bài {lesson.position}: {lesson.title}
                        </p>
                      );
                    })}
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </Card>
      </div>
      <Card className="p-5 col-span-2 h-fit">
        <div>
          <Image
            src={
              course?.thumbnail && course?.thumbnail.url
                ? course.thumbnail.url
                : "/images/no_image.jpg"
            }
            width={300}
            height={175}
            className="w-full"
            alt="course thumbnail"
          />
        </div>
        <div className={courseInfoClass}>
          <p>Trình độ</p>
          <p>{course?.level || "A1"}</p>
        </div>
        <div className={courseInfoClass}>
          <p>Chương</p>
          <p>{course?.totalSections || 1}</p>
        </div>
        <div className={courseInfoClass}>
          <p>Bài học</p>
          <p>{course?.totalLessons || 1}</p>
        </div>
        <Button
          type="button"
          className="mt-10 cursor-pointer bg-[#5900C1] hover:bg-[#5900C1]/90 p-5"
          onClick={handleEnroll}
          disabled={loading}
        >
          Đăng ký học
        </Button>
      </Card>
    </div>
  );
};

export default CourseDetail;
