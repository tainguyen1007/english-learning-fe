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
import { loginAsync, LoginData } from "@/services/auth.api";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { setCookie } from "cookies-next";
import { KEY_COOKIES } from "@/constant/cookies.constant";

const LoginForm = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (values: z.infer<typeof LoginSchema>) => {
    setLoading(true);
    try {
      const result = await loginAsync(values);
      toast.success("Đăng nhập thành công");
      handleLoginSucess(result.data);
    } catch (error: unknown) {
      if (axios.isAxiosError<{ error?: string }>(error)) {
        toast.error(
          error.response?.data?.error ??
            "Không thể đăng nhập. Vui lòng thử lại.",
        );
      } else {
        toast.error("Không thể đăng nhập. Vui lòng thử lại.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSucess = (result: LoginData) => {
    setCookie(KEY_COOKIES.ACCESS_TOKEN, result.token);
    router.push("/hoc-vien/thong-tin-ca-nhan");
    form.reset();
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
                {/* <p className="hover:underline cursor-pointer">Quên mật khẩu?</p> */}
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
          disabled={loading}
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
