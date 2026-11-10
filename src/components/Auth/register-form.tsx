"use client";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import Link from "next/link";
import { RegisterSchema } from "@/src/services/schemas/register.schema";

const RegisterForm = () => {
  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = (values: z.infer<typeof RegisterSchema>) => {
    console.log(values);
  };

  return (
    <div className="mx-auto flex w-[90dvw] flex-col items-center justify-center space-y-4 md:w-87.5 lg:w-100">
      <p className="text-3xl font-bold">Đăng ký</p>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
        <Controller
          name="username"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Họ tên</FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder="Nhập họ tên của bạn"
                autoComplete="off"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="email"
                placeholder="Nhập email của bạn"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Controller
          name="password"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Mật khẩu</FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="password"
                placeholder="Nhập mật khẩu của bạn"
              />
              <PasswordStrength password={field.value} />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" className="w-full">
          Đăng ký
        </Button>

        <p className="text-sm text-center text-text">
          Đã có tài khoản?{" "}
          <Link
            href="/dang-nhap"
            className="font-semibold text-primary underline"
          >
            Đăng nhập
          </Link>
        </p>
      </form>
    </div>
  );
};

export default RegisterForm;

const PasswordStrength = ({ password }: { password: string }) => {
  const checkPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 6) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    return strength;
  };

  return (
    <Progress
      value={(checkPasswordStrength(password) * 100) / 4}
      className={
        checkPasswordStrength(password) === 4
          ? "**:data-[slot=progress-indicator]:bg-green-500"
          : checkPasswordStrength(password) >= 2
            ? "**:data-[slot=progress-indicator]:bg-yellow-500"
            : "**:data-[slot=progress-indicator]:bg-red-500"
      }
    />
  );
};
