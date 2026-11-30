"use client";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  courseLevelOptions,
  courseStatusOptions,
} from "@/constant/course.constant";
import { getErrorMessage } from "@/helpers/get-error-message";
import { useCreateCourse, useUpdateCourse } from "@/hooks/use-course";
import { CreateCourseSchema } from "@/services/schemas/course.schema";
import { CourseLevel, CourseStatus, ICourse } from "@/types/course";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

const CourseForm = ({ course }: { course?: ICourse }) => {
  const [loading, setLoading] = useState(false);
  const { slug } = useParams();
  const router = useRouter();
  const createCourse = useCreateCourse();
  const updateCourse = useUpdateCourse();
  const isEdit = slug;
  const form = useForm<z.infer<typeof CreateCourseSchema>>({
    resolver: zodResolver(CreateCourseSchema),
    defaultValues: {
      title: course?.title || "",
      slug: course?.slug || "",
      level: course?.level || CourseLevel.A1,
      status: course?.status || CourseStatus.DRAFT,
      description: course?.description || "",
      goal: "",
    },
  });

  const onSubmit = (values: z.infer<typeof CreateCourseSchema>) => {
    setLoading(true);
    if (course && isEdit) {
      updateCourse.mutate(
        { id: course._id, data: values },
        {
          onSuccess: () => {
            toast.success("Cập nhất khóa học thành công");
          },

          onError: (error) => {
            toast.error(getErrorMessage(error, "Cập nhật khóa học thất bại"));
          },

          onSettled: () => setLoading(false),
        },
      );
    } else
      createCourse.mutate(values, {
        onSuccess: (data) => {
          toast.success("Tạo khóa học thành công");
          router.push(`/admin/quan-ly-khoa-hoc/${data._id}`);
        },

        onError: (error) => {
          toast.error(getErrorMessage(error, "Tạo khóa học thất bại"));
        },

        onSettled: () => setLoading(false),
      });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
      <Controller
        name="title"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Tên khóa học</FieldLabel>
            <Input
              {...field}
              id={field.name}
              placeholder="Nhập tên khóa học"
              autoComplete="off"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="slug"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Đường dẫn khóa học</FieldLabel>
            <Input
              {...field}
              id={field.name}
              placeholder="Dùng chữ thường không dấu, số và dấu gạch ngang vd: tieng-anh-nen-tang"
            />

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="flex gap-10">
        <Controller
          name="level"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Trình độ</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
                items={courseLevelOptions}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {courseLevelOptions.map((level) => {
                    return (
                      <SelectItem key={level.value} value={level.value}>
                        {level.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
                items={courseStatusOptions}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {courseStatusOptions.map((status) => {
                    return (
                      <SelectItem key={status.value} value={status.value}>
                        {status.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </div>

      <Controller
        name="description"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Mô tả khóa học</FieldLabel>
            <Textarea
              {...field}
              aria-invalid={fieldState.invalid}
              placeholder="Nhập mô tả khóa học...."
              className="min-h-25"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Controller
        name="goal"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field>
            <FieldLabel htmlFor={field.name}>Mục tiêu học tập</FieldLabel>
            <Textarea
              {...field}
              aria-invalid={fieldState.invalid}
              placeholder="I'm a software engineer..."
              className="min-h-25"
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
      <div className="flex justify-end">
        <Button
          className="bg-[#5900C1] hover:bg-[#5900C1]/80 cursor-pointer"
          type="submit"
          disabled={loading}
        >
          {isEdit ? "Lưu" : "Tạo"}
        </Button>
      </div>
    </form>
  );
};

export default CourseForm;
