import CourseCard from "../Course/course-card";
import { Input } from "../ui/input";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

const MyCourseList = () => {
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

  const courseStatus = [
    {
      value: "basic",
      title: "Tất cả",
    },
    {
      value: "independent",
      title: "Đang học",
    },
    {
      value: "proficient",
      title: "Đã hoàn thành",
    },
  ];

  return (
    <div className="py-10 space-y-5">
      <p className="text-xl text-[#23085A] fond-bold">Khóa học của tôi</p>
      <div className="flex justify-between gap-10">
        <Tabs>
          <TabsList>
            {courseStatus.map((item, index) => {
              return (
                <TabsTrigger
                  className="w-30 cursor-pointer"
                  key={index}
                  value={item.value}
                >
                  {item.title}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
        <Input
          placeholder="Tìm khóa học..."
          className="max-w-50 border-[#241638] bg-white rounded-sm"
        />
      </div>
      <div className="grid grid-cols-3 gap-5">
        {coursesMockData.map((course, index) => {
          return <CourseCard key={index} course={course} />;
        })}
      </div>
    </div>
  );
};

export default MyCourseList;
