"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import CourseForm from "./course-form";

const CreateCourse = () => {
  const router = useRouter();

  return (
    <div className="my-10">
      <div className="mb-5 items-center flex gap-3">
        <ArrowLeft className="cursor-pointer" onClick={() => router.back()} />
        <p className="text-2xl font-bold ">Tạo khóa học</p>
      </div>
      <div className="border p-5 rounded-lg">
        <p className="text-xl mb-4">Thông tin khóa học</p>
        <CourseForm />
      </div>
    </div>
  );
};

export default CreateCourse;
