import z from "zod";

const CreateUserSchema = z.object({
  username: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Vui lòng nhập tên người dùng"
          : "Tên người dùng không hợp lệ",
    })
    .max(50, "Tên người dùng không được vượt quá 50 ký tự")
    .refine((val) => val.trim().length > 0, {
      message: "Tên người dùng không được để trống",
    }),
  email: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Vui lòng nhập email"
          : "Email không hợp lệ",
    })
    .max(50, "Email không được vượt quá 50 ký tự")
    .regex(
      /^([A-Z0-9_+.-]+)@([A-Z0-9.-]+)\.([A-Z]{2,})$/i,
      "Vui lòng nhập đúng định dạng email",
    ),
  role: z.string(),
  status: z.string(),
});

export { CreateUserSchema };
