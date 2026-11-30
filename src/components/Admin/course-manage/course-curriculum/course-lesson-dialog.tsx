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
import { CreateLessonSchema } from "@/services/schemas/lesson.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Pen, Plus } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import {
  useCreateLesson,
  useDeleteLesson,
  useUpdateLesson,
} from "@/hooks/use-course";
import { ICourseLesson } from "@/types/course";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { getErrorMessage } from "@/helpers/get-error-message";

const RichTextEditor = dynamic(() => import("@/components/rich-text-editor"), {
  ssr: false,
  loading: () => <div className="min-h-40 animate-pulse rounded-md bg-muted" />,
});

const CourseLessonDialog = ({
  action = "create",
  lessons = [],
  lessonDetail = undefined,
  sectionId = "",
}: {
  action: "create" | "edit";
  lessons?: Array<ICourseLesson>;
  lessonDetail?: ICourseLesson;
  sectionId: string;
}) => {
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const form = useForm<z.infer<typeof CreateLessonSchema>>({
    resolver: zodResolver(CreateLessonSchema),
    defaultValues: {
      title: "",
      content: "",
    },
  });
  const isEdit = action === "edit";
  const createLesson = useCreateLesson();
  const updateLesson = useUpdateLesson();

  const onSubmit = (values: z.infer<typeof CreateLessonSchema>) => {
    setLoading(true);
    if (lessonDetail && isEdit) {
      updateLesson.mutate(
        {
          id: lessonDetail?._id,
          data: values,
        },
        {
          onSuccess: () => {
            toast.success("Cập nhật bài học thành công");
            setOpen(false);
            form.reset();
          },

          onError: (error) => {
            toast.error(getErrorMessage(error, "Cập nhật bài học thất bại"));
          },
          onSettled: () => setLoading(false),
        },
      );
    } else
      createLesson.mutate(
        {
          id: sectionId,
          data: {
            ...values,
            position: lessons.length + 1,
          },
        },
        {
          onSuccess: () => {
            toast.success("Tạo bài học thành công");
            setOpen(false);
            form.reset();
          },

          onError: (error) => {
            toast.error(getErrorMessage(error, "Tạo bài học thất bại"));
          },

          onSettled: () => setLoading(false),
        },
      );
  };

  useEffect(() => {
    if (isEdit && lessonDetail) {
      form.reset({
        title: lessonDetail.title,
        content: lessonDetail.content,
      });
    }
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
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
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <Controller
            name="title"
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
            name="content"
            control={form.control}
            render={({ field, fieldState }) => {
              return (
                <Field>
                  <FieldLabel htmlFor={field.name}>Nội dung bài học</FieldLabel>
                  <RichTextEditor
                    content={field.value}
                    onChange={field.onChange}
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
            <Button
              className="cursor-pointer bg-[#5900C1] hover:bg-[#5900C1]/80"
              type="submit"
              disabled={loading}
            >
              {action === "create" ? "Tạo" : "Lưu"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CourseLessonDialog;
