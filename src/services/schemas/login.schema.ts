import z from "zod";

export const LoginSchema = z.object({
  email: z.string({
    error: (issue) =>
      issue.input === undefined ? "Vui lòng nhập email" : "Email không hợp lệ",
  }),
  password: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? "Vui lòng nhập mật khẩu"
          : "Mật khẩu không hợp lệ",
    })
    .min(6, { message: "Mật khẩu phải dài tối thiểu 6 ký tự" })
    .refine((val) => val.trim().length > 0, {
      message: "Mật khẩu không được để trống",
    }),
});
