"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CourseForm from "./course-form";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import CourseLesson from "./course-lesson/course-lesson";
import CourseSectionDialog from "./course-lesson/course-section-dialog";

const EditCourse = () => {
  const router = useRouter();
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

  return (
    <div className="my-10">
      <div className="mb-5 items-center flex gap-3">
        <ArrowLeft className="cursor-pointer" onClick={() => router.back()} />
        <p className="text-2xl font-bold ">Tiếng anh</p>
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
      <div className="border p-5 rounded-lg">
        {option === "info" ? (
          <>
            {" "}
            <p className="text-xl mb-4">Thông tin khóa học</p>
            <CourseForm />
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-4">
              <p className="text-xl ">Chương trình học</p>
              <CourseSectionDialog action="create" />
            </div>
            <CourseLesson />
          </>
        )}
      </div>
    </div>
  );
};

export default EditCourse;
