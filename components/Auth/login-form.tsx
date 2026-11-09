"use client";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldDescription, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { RegisterSchema } from "@/services/schemas/register.schema";
import Link from "next/link";
import { LoginSchema } from "@/services/schemas/login.schema";

const LoginForm = () => {
  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = (values: z.infer<typeof LoginSchema>) => {
    console.log(values);
  };

  return (
    <div className="mx-auto flex w-[90dvw] flex-col items-center justify-center space-y-4 md:w-87.5 lg:w-100">
      <p className="text-3xl font-bold">Đăng nhập</p>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Email</FieldLabel>
              <Input
                {...field}
                id={field.name}
                placeholder="Nhập email của bạn"
                autoComplete="off"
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
              <FieldLabel htmlFor={field.name} className="flex justify-between">
                <p>Mật khẩu</p>{" "}
                <p className="hover:underline cursor-pointer">Quên mật khẩu?</p>
              </FieldLabel>
              <Input
                {...field}
                id={field.name}
                type="password"
                placeholder="Nhập mật khẩu của bạn"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        <Button type="submit" className="w-full">
          Đăng nhập
        </Button>

        <p className="text-sm text-center text-text">
          Chưa có tài khoản?{" "}
          <Link
            href="/dang-ky"
            className="font-semibold text-primary underline"
          >
            Đăng ký
          </Link>
        </p>
      </form>
    </div>
  );
};

export default LoginForm;
