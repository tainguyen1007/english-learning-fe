import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { ICourse } from "@/types/course";
import Link from "next/link";

const MyCourseCard = ({
  course,
  progress,
}: {
  course: ICourse;
  progress?: any;
}) => {
  return (
    <Link href={`/hoc-vien/learning/${course.slug}`}>
      <Card className="py-0 cursor-pointer">
        <CardHeader className="px-0">
          <div className="relative w-full h-50">
            <Image
              src={
                course.thumbnail && course.thumbnail.url
                  ? course.thumbnail.url
                  : "/images/no_image.jpg"
              }
              alt="Homepage"
              className="object-cover"
              fill
            />
          </div>
        </CardHeader>
        <CardContent className="space-y-2">
          <CardTitle>{course.title}</CardTitle>
          <CardDescription className="h-10 line-clamp-2">
            {course.description}
          </CardDescription>
        </CardContent>
        <CardFooter>
          <p>
            {course.totalSections} chương - {course.totalLessons} bài học
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default MyCourseCard;
