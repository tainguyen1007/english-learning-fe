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
import { getErrorMessage } from "@/helpers/get-error-message";
import { useCreateSection } from "@/hooks/use-course";
import { CreateSectionSchema } from "@/services/schemas/lesson.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "cn";
import { Pen, Plus } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const CourseSectionDialog = ({
  action = "create",
  curriculum = [],
  courseId = "",
}: {
  action: "create" | "edit";
  curriculum?: Array<any>;
  courseId: string;
}) => {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const form = useForm<z.infer<typeof CreateSectionSchema>>({
    resolver: zodResolver(CreateSectionSchema),
    defaultValues: {
      title: "",
    },
  });
  const createSection = useCreateSection();

  const onSubmit = (values: z.infer<typeof CreateSectionSchema>) => {
    createSection.mutate(
      {
        id: courseId,
        data: {
          title: values.title,
          position: curriculum.length + 1,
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
            <Plus size={16} /> Thêm chương
          </p>
        ) : (
          <Pen size={16} />
        )}
      </DialogTrigger>
      <DialogContent className="w-full  sm:max-w-lg">
        <DialogTitle>
          {action === "create" ? "Thêm chương" : "Chỉnh sửa chương"}
        </DialogTitle>
        <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
          <Controller
            name="title"
            control={form.control}
            render={({ field, fieldState }) => {
              return (
                <Field>
                  <FieldLabel htmlFor={field.name}>Tên chương</FieldLabel>
                  <Input
                    {...field}
                    id={field.name}
                    placeholder="Nhập tên chương"
                    autoComplete="off"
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
            >
              {action === "create" ? "Tạo" : "Lưu"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CourseSectionDialog;
