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
import { EnrollSchema } from "@/services/schemas/enroll.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import z from "zod";

const EnrollDialog = () => {
  const form = useForm<z.infer<typeof EnrollSchema>>({
    resolver: zodResolver(EnrollSchema),
    defaultValues: {
      userName: "",
      courseName: "",
    },
  });
  return (
    <Dialog>
      <DialogTrigger className="text-white p-2 rounded-lg bg-[#5900C1] hover:bg-[#5900C1]/80 cursor-pointer">
        <p className="flex items-center gap-2 text-sm">
          <Plus size={16} /> Thêm đăng ký
        </p>
      </DialogTrigger>
      <DialogContent className="w-full  sm:max-w-lg">
        <DialogTitle>Thêm đăng ký học</DialogTitle>
        <form className="space-y-5">
          <Controller
            name="userName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor={field.name}>Học viên</FieldLabel>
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
            name="courseName"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field>
                <FieldLabel htmlFor={field.name}>Khóa học</FieldLabel>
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

          <div className="flex justify-end gap-3">
            <DialogClose
              render={
                <Button variant="outline" className="cursor-pointer ">
                  Hủy
                </Button>
              }
            />
            <Button className="cursor-pointer bg-[#5900C1] hover:bg-[#5900C1]/80">
              Tạo
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default EnrollDialog;
