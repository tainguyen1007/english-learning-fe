import z from "zod";

export const CreateCourseSchema = z.object({
  courseName: z.string({
    error: (issue) =>
      issue.input === undefined
        ? "Vui lòng nhập tên khóa học"
        : "Tên không hợp lệ",
  }),
  slug: z.string({
    error: (issue) =>
      issue.input === undefined
        ? "Vui lòng nhập đường dẫn"
        : "Đường dẫn không hợp lệ",
  }),
  cefr: z.string(),
  skill: z.string(),
  description: z.string({
    error: (issue) =>
      issue.input === undefined
        ? "Vui lòng nhập mô tả khóa học"
        : "Mô tả khóa học không hợp lệ",
  }),
  goal: z.string().optional(),
});
