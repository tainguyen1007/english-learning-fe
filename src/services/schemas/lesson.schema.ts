import z from "zod";

const CreateLessonSchema = z.object({
  title: z
    .string({ error: "Tên bài học không hợp lệ" })
    .trim()
    .min(1, "Vui lòng nhập tên bài học"),

  content: z
    .string({ error: "Nội dung bài học không hợp lệ" })
    .trim()
    .min(1, "Vui lòng nhập nội dung bài học"),
});

const CreateSectionSchema = z.object({
  title: z
    .string({ error: "Tên chương không hợp lệ" })
    .trim()
    .min(1, "Vui lòng nhập tên chương"),
});

export { CreateLessonSchema, CreateSectionSchema };
