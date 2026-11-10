"use client";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Link from "next/link";
import { LoginSchema } from "@/services/schemas/login.schema";
import { Card } from "../ui/card";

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
    <Card className="flex flex-col items-center justify-center space-y-4 p-5 w-100">
      <p className="text-3xl font-bold text-[#27004C]">Đăng nhập</p>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
        <Controller
          name="email"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name} className="text-[#27004C]">
                Email
              </FieldLabel>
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
              <FieldLabel
                htmlFor={field.name}
                className="flex justify-between text-[#27004C]"
              >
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

        <Button
          type="submit"
          className="w-full bg-[#5900C1] hover:bg-[#27004C] cursor-pointer py-5"
        >
          Đăng nhập
        </Button>

        <p className="text-sm text-center text-text">
          Chưa có tài khoản?{" "}
          <Link
            href="/dang-ky"
            className="font-semibold underline text-[#27004C]"
          >
            Đăng ký
          </Link>
        </p>
      </form>
    </Card>
  );
};

export default LoginForm;
