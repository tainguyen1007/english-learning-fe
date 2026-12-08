"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CourseForm from "./course-form";
import { ArrowLeft } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import { useRef, useState } from "react";
import CourseCurriculum from "./course-curriculum/course-curriculum";
import CourseSectionDialog from "./course-curriculum/course-section-dialog";
import { useCourseDetail, useUploadCourseThumbnail } from "@/hooks/use-course";
import { Spinner } from "@/components/ui/spinner";
import Image from "next/image";
import { toast } from "sonner";
import { getErrorMessage } from "@/helpers/get-error-message";

const EditCourse = () => {
  const router = useRouter();
  const { slug } = useParams<{ slug: string }>();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [option, setOption] = useState<string>("info");

  const options = [
    {
      value: "info",
      title: "Thông tin",
    },
    {
      value: "lesson",
      title: "Chương trình học",
    },
  ];

  const { data: course, isPending } = useCourseDetail(slug);
  const { mutateAsync: uploadThumbnail, isPending: isUploading } =
    useUploadCourseThumbnail();

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (files: File[]) => {
    const file = files[0];
    if (!file || isUploading) return;
    if (!file.type.startsWith("image/")) {
      return toast.error("Vui lòng up ảnh đúng định dạng");
    }
    if (file.size > 1048576) {
      return toast.error("Vui lòng up file dưới 1MB");
    }
    toast.promise(
      uploadThumbnail({
        id: course?._id || "",
        data: { file },
        slug: course?.slug || "",
      }),
      {
        loading: "Đang tải ảnh...",
        success: "Cập nhật thành công",
        error: (error) => getErrorMessage(error, "Cập nhật thất bại"),
      },
    );
  };

  return (
    <div className="my-10">
      {isPending ? (
        <div className="flex h-100 justify-center items-center">
          <Spinner className="size-10" />
        </div>
      ) : (
        <>
          <div className="mb-5 items-center flex gap-3">
            <ArrowLeft
              className="cursor-pointer"
              onClick={() => router.back()}
            />
            <p className="text-2xl font-bold ">{course?.title}</p>
          </div>
          <Tabs
            value={option}
            className="mb-5"
            onValueChange={(value: string) => setOption(value)}
          >
            <TabsList variant="line">
              {options.map((item, index) => {
                return (
                  <TabsTrigger
                    className=" cursor-pointer p-3 data-active:text-[#5900C1] data-active:after:bg-[#5900C1] hover:text-[#5900C1]"
                    key={index}
                    value={item.value}
                  >
                    {item.title}
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
          <div className="grid grid-cols-[minmax(0,1fr)_400px] gap-5">
            <div className="border p-5 rounded-lg h-fit">
              {option === "info" ? (
                <>
                  <p className="text-xl mb-4">Thông tin khóa học</p>
                  <CourseForm course={course} />
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <p className="text-xl ">Chương trình học</p>
                    <CourseSectionDialog
                      action="create"
                      curriculum={course?.curriculum || []}
                      courseId={course?._id || ""}
                    />
                  </div>
                  {course?.curriculum && course.curriculum.length > 0 && (
                    <CourseCurriculum course={course} />
                  )}
                </>
              )}
            </div>
            <div className="border p-5 rounded-lg h-fit">
              <div onClick={handleClick} className="cursor-pointer">
                <input
                  ref={fileInputRef}
                  hidden
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    handleFileChange(Array.from(e.target.files || []))
                  }
                />
                <Image
                  src={
                    course?.thumbnail && course?.thumbnail.url
                      ? course.thumbnail.url
                      : "/images/home-banner.png"
                  }
                  width={400}
                  height={300}
                  alt="course thumbnail"
                  className="rounded-lg h-75"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EditCourse;
