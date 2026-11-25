import z from "zod";

export const LoginSchema = z.object({
  email: z
    .string({
      error: "Vui lòng nhập email",
    })
    .trim()
    .min(1, "Email không được để trống")
    .max(50, "Email không được vượt quá 50 ký tự"),
  password: z
    .string({
      error: "Vui lòng nhập mật khẩu",
    })
    .trim()
    .min(6, { message: "Mật khẩu phải dài tối thiểu 6 ký tự" }),
});
