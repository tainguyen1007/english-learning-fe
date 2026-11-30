import { CourseLevel, CourseStatus } from "@/types/course";
import z from "zod";

export const CreateCourseSchema = z.object({
  title: z.string({ error: "Vui lòng nhập tên khóa học" }),
  slug: z.string({ error: "Vui lòng nhập đường dẫn" }),
  level: z.enum(CourseLevel, { error: "Vui lòng chọn trình độ khóa học" }),
  status: z.enum(CourseStatus, { error: "Vui lòng chọn trạng thái khóa học" }),
  description: z.string({ error: "Vui lòng nhập mô tả khóa học" }),
  goal: z.string().optional(),
});
