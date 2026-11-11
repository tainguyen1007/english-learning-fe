"use client";
import { Search } from "lucide-react";
import { Card } from "../ui/card";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Button } from "../ui/button";
import HomeHeader from "../Home/home-header";
import HomeFooter from "../Home/home-footer";
import CourseCard from "./course-card";

const ListCourse = () => {
  const items = [
    { label: "A1", value: "A1" },
    { label: "A2", value: "A2" },
    { label: "B1", value: "B1" },
  ];
  const coursesMockData = [
    {
      title: "Tiếng Anh nền tảng",
      desc: "Xây nền tảng vững chắc với ngữ pháp và những mẫu câu quen thuộc mỗi ngày.",
      section: 6,
      lesson: 24,
      thumbnail: "",
    },
    {
      title: "Tiếng Anh trong cuộc sống",
      desc: "Làm quen với cách diễn đạt tự nhiên trong những tình huống thường gặp.",
      section: 8,
      lesson: 32,
      thumbnail: "",
    },
    {
      title: "Đọc hiểu thật tự tin",
      desc: "Phát triển kỹ năng đọc, hiểu ý chính và khám phá những góc nhìn mới.",
      section: 5,
      lesson: 20,
      thumbnail: "",
    },
    {
      title: "Tiếng Anh nền tảng",
      desc: "Xây nền tảng vững chắc với ngữ pháp và những mẫu câu quen thuộc mỗi ngày.",
      section: 6,
      lesson: 24,
      thumbnail: "",
    },
  ];

  const handleReset = () => {};
  return (
    <>
      <HomeHeader />
      <div className="max-w-7xl mx-auto space-y-10 my-10">
        <Card className="flex flex-row gap-4 px-5 bg-[#F0E9F7]">
          <div className="relative w-full">
            <Search className="absolute top-2 left-2 text-gray-700 size-4" />
            <Input
              placeholder="Tìm tên khóa học..."
              className="pl-8 border-[#241638] bg-white rounded-sm"
            />
          </div>
          <Select>
            <SelectTrigger className="w-45 border-[#241638] bg-white rounded-sm">
              <SelectValue placeholder="Tất cả trình độ" />
            </SelectTrigger>
            <SelectContent>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-45 border-[#241638] bg-white rounded-sm">
              <SelectValue placeholder="Tất cả kỹ năng" />
            </SelectTrigger>
            <SelectContent>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="button"
            className="bg-[#873BFF] px-5 hover:bg-[#27004C]"
            onClick={handleReset}
          >
            Đặt lại
          </Button>
        </Card>
        <div className="grid grid-cols-3 gap-5">
          {coursesMockData.map((course, index) => {
            return <CourseCard course={course} />;
          })}
        </div>
      </div>
      <HomeFooter />
    </>
  );
};

export default ListCourse;
