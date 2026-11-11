"use client";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { CreateUserSchema } from "@/services/schemas/user.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { Pen, Plus } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import z from "zod";

const UserDialog = ({ action = "create" }: { action: "create" | "edit" }) => {
  const form = useForm<z.infer<typeof CreateUserSchema>>({
    resolver: zodResolver(CreateUserSchema),
    defaultValues: {
      username: "",
      email: "",
      role: "Người dùng",
      status: "Hoạt động",
    },
  });
  return (
    <Dialog>
      <DialogTrigger
        className={cn(
          "cursor-pointer",
          action === "create" &&
            "text-white p-2 rounded-lg bg-[#5900C1] hover:bg-[#5900C1]/80",
        )}
      >
        {action === "create" ? (
          <p className="flex items-center gap-2 text-sm">
            <Plus size={16} /> Thêm người dùng
          </p>
        ) : (
          <Pen size={16} />
        )}
      </DialogTrigger>
      <DialogContent className="w-full  sm:max-w-lg">
        <DialogTitle>
          {action === "create" ? "Thêm người dùng" : "Chỉnh sửa người dùng"}
        </DialogTitle>
        <form className="space-y-5">
          <Controller
            name="username"
            control={form.control}
            render={({ field, fieldState }) => {
              return (
                <Field>
                  <FieldLabel htmlFor={field.name}>Tên người dùng</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Nhập tên người dùng"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              );
            }}
          />
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => {
              return (
                <Field>
                  <FieldLabel htmlFor={field.name}>Email người dùng</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Nhập email người dùng"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              );
            }}
          />

          <div className="flex gap-5">
            <Controller
              name="role"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Vai trò</FieldLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A1">Người dùng</SelectItem>
                      <SelectItem value="A2">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel htmlFor={field.name}>Trạng thái</FieldLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A1">Hoạt động</SelectItem>
                      <SelectItem value="A2">Tạm khóa</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </div>

          <div className="flex justify-end gap-3">
            <DialogClose
              render={
                <Button variant="outline" className="cursor-pointer ">
                  Hủy
                </Button>
              }
            />
            <Button className="cursor-pointer bg-[#5900C1] hover:bg-[#5900C1]/80">
              {action === "create" ? "Tạo" : "Lưu"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UserDialog;
