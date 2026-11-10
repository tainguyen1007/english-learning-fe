import Image from "next/image";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { Card } from "../ui/card";
import { Button } from "../ui/button";

const CourseDetail = () => {
  const courseData = {
    title: "Tiếng Anh trong cuộc sống",
    desc: "Làm quen với cách diễn đạt tự nhiên trong những tình huống thường gặp",
    learn: [
      "Nắm vững kiến thức cốt lõi ở trình độ A2",
      "Vận dụng kiến thức qua ví dụ và bài tập thực hành",
      "Hiểu và sử dụng các mẫu câu trong ngữ cảnh phù hợp",
    ],
    section: [
      "Khởi đầu hành trình",
      "Những điều quen thuộc",
      "Khám phá cách diễn đạt",
      "Khám phá cách diễn đạt",
    ],
    lesson: [
      "Kiến thức trọng tâm",
      "Ví dụ trong cuộc sống",
      "Luyện tập ứng dụng",
    ],
    total: {
      section: 3,
      lesson: 9,
    },
    thumbnail: "/images/feat-1.png",
  };
  const courseInfoClass = "flex justify-between text-[#23085A]";
  return (
    <div className="grid grid-cols-6 gap-20">
      <div className="col-span-4">
        <p className="text-3xl font-bold text-[#23085A] my-4">
          {courseData.title}
        </p>
        <p className="text-[#23085A] my-4">{courseData.desc}</p>
        <Card className="p-5">
          <p className="text-[#23085A] text-xl">Nội dung khóa học</p>
          <p className="text-[#27004C]">
            {courseData.total.section} chương - {courseData.total.lesson} bài
            học
          </p>
          <p className="text-[#23085A] text-xl">Bạn sẽ học được gì?</p>
          <ul className="list-disc list-inside">
            {courseData.learn.map((item, index) => {
              return (
                <li key={index} className="text-[#27004C]">
                  {item}
                </li>
              );
            })}
          </ul>
          <Accordion className="w-full" multiple>
            {courseData.section.map((item, index) => {
              return (
                <AccordionItem value={index} key={index}>
                  <AccordionTrigger className="text-[#23085A]">
                    Chương {index + 1}: {item}
                  </AccordionTrigger>
                  <AccordionContent>
                    {courseData.lesson.map((item, index) => {
                      return (
                        <p key={index} className="text-[#27004C]">
                          Bài {index + 1}: {item}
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
        <Image
          src={courseData.thumbnail}
          width={300}
          height={175}
          className="object-contain"
          alt="course thumbnail"
        />
        <div className={courseInfoClass}>
          <p>Trình độ</p>
          <p>A1</p>
        </div>
        <div className={courseInfoClass}>
          <p>Chương</p>
          <p>{courseData.total.section}</p>
        </div>
        <div className={courseInfoClass}>
          <p>Bài học</p>
          <p>{courseData.total.lesson}</p>
        </div>
        <div className={courseInfoClass}>
          <p>Hình thức học</p>
          <p>Tự học trực tuyến</p>
        </div>
        <Button
          type="button"
          className="mt-10 cursor-pointer bg-[#5900C1] hover:bg-[#5900C1]/90 p-5"
        >
          Đăng ký học
        </Button>
      </Card>
    </div>
  );
};

export default CourseDetail;
