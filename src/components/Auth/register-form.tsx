"use client";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Field, FieldError, FieldLabel } from "../ui/field";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import Link from "next/link";
import { RegisterSchema } from "@/services/schemas/register.schema";
import { Card } from "../ui/card";
import { Spinner } from "../ui/spinner";
import { useState } from "react";
import { registerAsync } from "@/services/auth.api";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";

const RegisterForm = () => {
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
    mode: "onChange",
  });

  const onSubmit = async (values: z.infer<typeof RegisterSchema>) => {
    setLoading(true);
    try {
      await registerAsync(values);
      toast.success("Đăng ký thành công");
      router.push("/dang-nhap");
    } catch (error: unknown) {
      if (axios.isAxiosError<{ error?: string }>(error)) {
        toast.error(
          error.response?.data?.error ?? "Không thể đăng ký. Vui lòng thử lại.",
        );
      } else {
        toast.error("Không thể đăng ký. Vui lòng thử lại.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="flex-col items-center justify-center space-y-4 w-100 p-5">
      <p className="text-3xl font-bold text-[#27004C]">Đăng ký</p>
      <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
        <Controller
          name="fullName"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name} className="text-[#27004C]">
                Họ tên
              </FieldLabel>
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
              <FieldLabel htmlFor={field.name} className="text-[#27004C]">
                Email
              </FieldLabel>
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
              <FieldLabel htmlFor={field.name} className="text-[#27004C]">
                Mật khẩu
              </FieldLabel>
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

        <Button
          type="submit"
          className="w-full bg-[#5900C1] hover:bg-[#27004C] cursor-pointer py-5"
          disabled={loading}
        >
          {loading && <Spinner />}
          Đăng ký
        </Button>

        <p className="text-sm text-center text-text">
          Đã có tài khoản?{" "}
          <Link
            href="/dang-nhap"
            className="font-semibold text-[#27004C] underline"
          >
            Đăng nhập
          </Link>
        </p>
      </form>
    </Card>
  );
};

export default RegisterForm;

export const PasswordStrength = ({ password }: { password: string }) => {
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
