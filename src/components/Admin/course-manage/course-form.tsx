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
import { CreateCourseSchema } from "@/services/schemas/course.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

const CourseForm = () => {
  const router = useRouter();
  const form = useForm<z.infer<typeof CreateCourseSchema>>({
    resolver: zodResolver(CreateCourseSchema),
    defaultValues: {
      courseName: "",
      slug: "",
      cefr: "A1",
      skill: "Viết",
      description: "",
      goal: "",
    },
  });
  const onSubmit = (values: z.infer<typeof CreateCourseSchema>) => {
    console.log(values);
  };
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="w-full space-y-5">
      <Controller
        name="courseName"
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
              type="password"
              placeholder="Dùng chữ thường không dấu, số và dấu gạch ngang vd: tieng-anh-nen-tang"
            />

            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <div className="flex gap-10">
        <Controller
          name="cefr"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Trình độ</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A1">A1</SelectItem>
                  <SelectItem value="A2">A2</SelectItem>
                  <SelectItem value="B1">B1</SelectItem>
                </SelectContent>
              </Select>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
        <Controller
          name="skill"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field>
              <FieldLabel htmlFor={field.name}>Kỹ năng</FieldLabel>
              <Select
                name={field.name}
                value={field.value}
                onValueChange={field.onChange}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="A1">Nói</SelectItem>
                  <SelectItem value="A2">Viết</SelectItem>
                  <SelectItem value="B1">Đọc</SelectItem>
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
              placeholder="I'm a software engineer..."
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
        <Button className="bg-[#5900C1] hover:bg-[#5900C1]/80 cursor-pointer">
          Tạo
        </Button>
      </div>
    </form>
  );
};

export default CourseForm;
