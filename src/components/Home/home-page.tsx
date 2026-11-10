"use client";
import Image from "next/image";
import { Button } from "../ui/button";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { useRouter } from "next/navigation";

const HomePage = () => {
  const englishCEFR = [
    {
      value: "basic",
      title: "Basic",
    },
    {
      value: "independent",
      title: "Independent",
    },
    {
      value: "proficient",
      title: "Proficient",
    },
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

  const featMockData = [
    {
      thumbnail: "/images/feat-1.png",
      title: "Tài liệu học miễn phí",
      content:
        "Luyện tập tiếng Anh hằng ngày bằng tài liệu được cung cấp miễn phí",
    },
    {
      thumbnail: "/images/feat-2.png",
      title: "Các khóa học đa dạng",
      content: "Đầy đủ các khóa học tùy thuộc theo nhu cầu của bạn",
    },
    {
      thumbnail: "/images/feat-3.png",
      title: "Lộ trình học rõ ràng",
      content: "Cung cấp lộ trình học rõ ràng để nâng cao trình độ tiếng Anh",
    },
  ];

  const router = useRouter();

  return (
    <div className="mx-auto max-w-400 space-y-10">
      <section className="max-w-7xl mx-auto grid grid-cols-2 gap-10">
        <div className="w-full flex flex-col justify-center">
          <div className="text-6xl font-bold text-[#23085A]">
            <p>Tiếng Anh tốt hơn</p>
            <p>Tự tin hơn mỗi ngày</p>
          </div>
          <p className="max-w-4/6 text-sm my-6 text-[#23085A]">
            Không cần vội vàng, chỉ cần bắt đầu. Khám phá các khóa học phù hợp
            với trình độ và xây dựng sự tự tin qua từng bài học nhỏ.
          </p>
          <Button className="w-fit bg-[#5900C1] p-5 cursor-pointer hover:bg-[#5900C1]/90">
            Khám phá khóa học
          </Button>
        </div>
        <Image
          src="/images/home-banner.png"
          alt="Homepage"
          width={600}
          height={400}
          loading="eager"
        />
      </section>
      <section className="w-full flex flex-col items-center space-y-5  ">
        <h3 className="text-3xl text-[#23085A] font-bold">Các khóa học</h3>
        <p className="text-[#27004C]">
          Lựa chọn các khóa học phù hợp với nhu cầu của bạn
        </p>
        <Tabs defaultValue={englishCEFR[0].value}>
          <TabsList variant="line">
            {englishCEFR.map((item, index) => {
              return (
                <TabsTrigger
                  className="w-50 cursor-pointer p-5 data-active:text-[#5900C1] data-active:after:bg-[#5900C1] hover:text-[#5900C1]"
                  key={index}
                  value={item.value}
                >
                  {item.title}
                </TabsTrigger>
              );
            })}
          </TabsList>
        </Tabs>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full py-10"
        >
          <CarouselContent className="py-2.5">
            {coursesMockData.map((course, index) => (
              <CarouselItem key={index} className="basis-1/2 lg:basis-1/3">
                <Card className="py-0 cursor-pointer ">
                  <CardHeader className="px-0">
                    <div className="relative w-full h-50">
                      <Image
                        src="/images/home-banner.png"
                        alt="Homepage"
                        className="object-cover"
                        fill
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <CardTitle>{course.title}</CardTitle>
                    <CardDescription className="h-10 line-clamp-2">
                      {course.desc}
                    </CardDescription>
                  </CardContent>
                  <CardFooter>
                    <p>
                      {course.section} chương - {course.lesson} bài học
                    </p>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </section>
      <section className="flex flex-col items-center">
        <h3 className="text-3xl text-[#23085A] font-bold">
          Các lợi ích khi tham gia
        </h3>
        <div className="grid grid-cols-3 gap-5 mt-10">
          {featMockData.map((item, index) => {
            return (
              <div key={index}>
                <div className="w-full h-75 relative">
                  <Image
                    src={item.thumbnail}
                    fill
                    alt="feature"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-[#23085A] text-3xl my-5 font-bold">
                  {item.title}
                </h3>
                <p className="text-[#27004C] text-lg">{item.content}</p>
              </div>
            );
          })}
        </div>
      </section>
      <section className="max-w-7xl mx-auto w-full mb-10">
        <Card className="flex-row flex items-center justify-between p-10 bg-[#5900C1]">
          <div className="text-white">
            <p className="text-xl font-bold">Trở thành hội viên ngay hôm nay</p>
            <p className="text-[#D4C3E8]">Để học tiếng Anh tốt hơn</p>
          </div>
          <Button
            className=" bg-[#873BFF] font-bold text-xl p-6 cursor-pointer hover:bg-[#27004C]"
            onClick={() => router.push("/dang-ky")}
          >
            Đăng ký ngay
          </Button>
        </Card>
      </section>
    </div>
  );
};

export default HomePage;
