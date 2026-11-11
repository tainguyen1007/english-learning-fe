import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";

const CourseCard = ({
  course,
  progress,
}: {
  course: {
    title: string;
    desc: string;
    section: number;
    lesson: number;
    thumbnail: string;
  };
  progress?: any;
}) => {
  return (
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
  );
};

export default CourseCard;
