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
import {
  CreateUserSchema,
  UpdateUserSchema,
} from "@/services/schemas/user.schema";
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
import { IUser, UserRole, UserStatus } from "@/types/user";
import { PasswordStrength } from "@/components/Auth/register-form";
import { useCreateUser, useUpdateUser } from "@/hooks/use-users";
import { toast } from "sonner";
import { getErrorMessage } from "@/helpers/get-error-message";
import { useEffect, useState } from "react";

const UserDialog = ({
  action = "create",
  userDetail = undefined,
}: {
  action: "create" | "edit";
  userDetail?: IUser;
}) => {
  const userRole = [
    { label: "Quản trị viên", value: UserRole.ADMIN },
    { label: "Học viên", value: UserRole.STUDENT },
  ];
  const userStatus = [
    { label: "Hoạt động", value: UserStatus.ACTIVE },
    { label: "Khóa", value: UserStatus.BLOCKED },
  ];
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const [open, setOpen] = useState(false);
  const isEdit = action === "edit";
  const UserSchema = z.union([CreateUserSchema, UpdateUserSchema]);
  const form = useForm<z.infer<typeof UserSchema>>({
    resolver: zodResolver(isEdit ? UpdateUserSchema : CreateUserSchema),
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      role: UserRole.STUDENT,
      status: UserStatus.ACTIVE,
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (userDetail && isEdit) {
      form.reset(userDetail);
    }
  }, [userDetail]);

  const onSubmit = (values: z.infer<typeof UserSchema>) => {
    if (!isEdit && "password" in values) {
      createUser.mutate(values, {
        onSuccess: () => {
          toast.success("Thêm người dùng thành công");
          form.reset();
          setOpen(false);
        },

        onError: (error) => {
          toast.error(getErrorMessage(error, "Thêm người dùng thất bại"));
        },
      });
    } else {
      updateUser.mutate(
        {
          id: userDetail?._id || "",
          data: values,
        },
        {
          onSuccess: () => {
            toast.success("Cập nhật người dùng thành công");
            form.reset();
            setOpen(false);
          },

          onError: (error) => {
            toast.error(getErrorMessage(error, "Cập nhật người dùng thất bại"));
          },
        },
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <Controller
            name="fullName"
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
                    disabled={isEdit}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              );
            }}
          />
          {!isEdit && (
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
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          )}

          <div className="flex gap-5">
            <Controller
              name="role"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel id={field.name}>Vai trò</FieldLabel>
                  <Select
                    name={field.name}
                    value={field.value}
                    items={userRole}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {userRole.map((role) => {
                        return (
                          <SelectItem key={role.value} value={role.value}>
                            {role.label}
                          </SelectItem>
                        );
                      })}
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
                  <FieldLabel id={field.name}>Trạng thái</FieldLabel>
                  <Select
                    items={userStatus}
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {userStatus.map((status) => {
                        return (
                          <SelectItem key={status.value} value={status.value}>
                            {status.label}
                          </SelectItem>
                        );
                      })}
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
            <Button
              className="cursor-pointer bg-[#5900C1] hover:bg-[#5900C1]/80"
              type="submit"
              disabled={createUser.isPending || updateUser.isPending}
            >
              {action === "create" ? "Tạo" : "Lưu"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UserDialog;
