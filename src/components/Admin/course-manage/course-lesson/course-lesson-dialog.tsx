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
import { Textarea } from "@/components/ui/textarea";
import { CreateLessonSchema } from "@/services/schemas/lesson.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pen, Plus } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const CourseLessonDialog = ({
  action = "create",
}: {
  action: "create" | "edit";
}) => {
  const form = useForm<z.infer<typeof CreateLessonSchema>>({
    resolver: zodResolver(CreateLessonSchema),
    defaultValues: {
      lessonName: "",
      lessonContent: "",
    },
  });
  return (
    <Dialog>
      <DialogTrigger className="cursor-pointer">
        {action === "create" ? (
          <p className="flex items-center gap-2 text-sm">
            <Plus size={16} /> Thêm bài học
          </p>
        ) : (
          <Pen size={16} />
        )}
      </DialogTrigger>
      <DialogContent className="w-full  sm:max-w-lg">
        <DialogTitle>
          {action === "create" ? "Thêm bài học" : "Chỉnh sửa bài học"}
        </DialogTitle>
        <form className="space-y-5">
          <Controller
            name="lessonName"
            control={form.control}
            render={({ field, fieldState }) => {
              return (
                <Field>
                  <FieldLabel htmlFor={field.name}>Tên bài học</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Nhập tên bài học"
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
            name="lessonContent"
            control={form.control}
            render={({ field, fieldState }) => {
              return (
                <Field>
                  <FieldLabel htmlFor={field.name}>Nội dung bài học</FieldLabel>
                  <Textarea
                    {...field}
                    id={field.name}
                    placeholder="Nhập nội dung bài học"
                    className="min-h-40"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              );
            }}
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
              {action === "create" ? "Tạo" : "Lưu"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CourseLessonDialog;
