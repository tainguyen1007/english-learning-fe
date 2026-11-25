import z from "zod";

export const RegisterSchema = z.object({
  fullName: z
    .string({
      error: "Vui lòng nhập tên người dùng",
    })
    .trim()
    .min(1, "Tên người dùng không được để trống")
    .max(50, "Tên người dùng không được vượt quá 50 ký tự"),
  email: z
    .string({
      error: "Vui lòng nhập email",
    })
    .trim()
    .min(1, "Email không được để trống")
    .max(50, "Email không được vượt quá 50 ký tự")
    .pipe(z.email("Vui lòng nhập đúng định dạng email")),

  password: z
    .string({
      error: "Vui lòng nhập mật khẩu",
    })
    .min(6, "Mật khẩu phải dài tối thiểu 6 ký tự")
    .regex(/[A-Z]/, "Mật khẩu phải chứa ít nhất một ký tự viết hoa")
    .regex(/[a-z]/, "Mật khẩu phải chứa ít nhất một ký tự viết thường")
    .regex(/[0-9]/, "Mật khẩu phải chứa ít nhất một chữ số"),
});
