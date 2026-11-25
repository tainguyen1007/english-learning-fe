"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useMe } from "@/hooks/use-me";
import { UpdateProfileSchema } from "@/services/schemas/user.schema";
import { UserRole } from "@/types/user";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { Spinner } from "../ui/spinner";
import { useEffect, useRef, useState } from "react";
import { updateProfileAsync, uploadUserAvatarAsync } from "@/services/user.api";
import { toast } from "sonner";
import axios from "axios";
import { useUploadAvatar } from "@/hooks/use-upload-avatar";

const UserInfo = () => {
  const { data: user, isPending, refetch } = useMe();
  const { mutateAsync: uploadAvatar, isPending: isUploading } =
    useUploadAvatar();
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const form = useForm<z.infer<typeof UpdateProfileSchema>>({
    resolver: zodResolver(UpdateProfileSchema),
    defaultValues: {
      fullName: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (user) {
      form.reset({
        fullName: user.fullName,
      });
    }
  }, [isPending, user]);

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (files: File[]) => {
    const file = files[0];
    if (!file || isUploading) return;
    if (!file.type.startsWith("image/")) {
      return toast.error("Vui lòng up ảnh đúng định dạng");
    }
    if (file.size > 1048576) {
      return toast.error("Vui lòng up file dưới 1MB");
    }
    toast.promise(uploadAvatar({ file }), {
      loading: "Đang tải ảnh...",
      success: "Cập nhật thành công",
      error: "Cập nhật thất bại",
    });
  };

  const onSubmit = async (values: z.infer<typeof UpdateProfileSchema>) => {
    setLoading(true);
    try {
      const res = await updateProfileAsync(values);
      toast.success("Cập nhật thông tin thành công");
      form.reset(res.data.data);
      refetch();
    } catch (error: unknown) {
      toast.error(
        axios.isAxiosError<{ error?: string }>(error) &&
          error.response?.data?.error
          ? error.response?.data?.error
          : "Cập nhật thất bại",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-10">
      {isPending ? (
        <div className="flex h-100 justify-center items-center">
          <Spinner className="size-10" />
        </div>
      ) : (
        <Card className="p-5 w-2xl">
          <div className="flex gap-3 items-center">
            <div onClick={handleClick} className="cursor-pointer">
              <input
                ref={fileInputRef}
                hidden
                type="file"
                accept="image/*"
                onChange={(e) =>
                  handleFileChange(Array.from(e.target.files || []))
                }
              />
              <Avatar className="size-10">
                {user?.avatar && <AvatarImage src={user?.avatar.url} />}
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <p>{user?.fullName}</p>
              <p>
                {user?.role === UserRole.ADMIN ? "Quản trị viên" : "Học viên"}
              </p>
            </div>
          </div>

          <div>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="w-full space-y-5"
            >
              <Controller
                name="fullName"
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
              <Field>
                <FieldLabel className="text-[#27004C]">Email</FieldLabel>
                <Input value={user?.email} disabled />
              </Field>

              <Button
                type="submit"
                className="w-full bg-[#5900C1] hover:bg-[#27004C] cursor-pointer py-5"
                disabled={loading || isUploading}
              >
                Thay đổi
              </Button>
            </form>
          </div>
        </Card>
      )}
    </div>
  );
};

export default UserInfo;
