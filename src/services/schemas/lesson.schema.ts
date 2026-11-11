import z from "zod";

const CreateLessonSchema = z.object({
  lessonName: z.string({
    error: (issue) =>
      issue.input === undefined ? "Vui lòng nhập bài học" : "Tên không hợp lệ",
  }),
  lessonContent: z.string({
    error: (issue) =>
      issue.input === undefined
        ? "Vui lòng nhập nội dung bài học"
        : "Nội dung không hợp lệ",
  }),
});

const AddSectionSchema = z.object({
  sectionTitle: z.string({
    error: (issue) =>
      issue.input === undefined
        ? "Vui lòng nhập tên chương"
        : "Tên không hợp lệ",
  }),
});

export { CreateLessonSchema, AddSectionSchema };
