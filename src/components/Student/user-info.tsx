"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { RegisterSchema } from "@/services/schemas/register.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const UserInfo = () => {
  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      username: "Tài Nguyễn",
      email: "tai.nguyen@example.com",
      password: "",
    },
    mode: "onChange",
  });
  return (
    <div className="mt-10">
      <Card className="p-5 w-2xl">
        <div className="flex gap-3 items-center">
          <Avatar className="size-10">
            <AvatarImage src="https://github.com/shadcn.png" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <p>Tài nguyễn</p>
        </div>
        <div>
          <form onSubmit={() => {}} className="w-full space-y-5">
            <Controller
              name="username"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name} className="text-[#27004C]">
                    Họ tên
                  </FieldLabel>
                  <Input {...field} id={field.name} />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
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
                  <Input {...field} id={field.name} disabled />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />

            <Button
              type="submit"
              className="w-full bg-[#5900C1] hover:bg-[#27004C] cursor-pointer py-5"
            >
              Thay đổi
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
};

export default UserInfo;
