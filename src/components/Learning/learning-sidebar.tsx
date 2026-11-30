"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, LockKeyhole } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { ScrollArea } from "../ui/scroll-area";
import { useCourseDetail, useCourseProgress } from "@/hooks/use-course";
import { cn } from "cn";

const LearningSidebar = () => {
  const { slug, id } = useParams<{ slug: string; id: string }>();

  const courseQuery = useCourseDetail(slug);
  const courseId = courseQuery.data?._id;
  const curriculum = courseQuery.data?.curriculum ?? [];

  const [value, setValue] = useState<string[]>([]);
  const progressQuery = useCourseProgress(courseId || "");

  const completedLessonIds = useMemo(
    () =>
      new Set(
        (progressQuery.data?.lessons ?? [])
          .filter((progress) => progress.completed)
          .map((progress) => progress.lessonId),
      ),
    [progressQuery.data?.lessons],
  );

  const nextLessonId = progressQuery.data?.nextLessonId;

  const activeSectionId = curriculum.find((section) =>
    section.lessons.some((lesson) => lesson._id === id),
  )?._id;

  useEffect(() => {
    if (!activeSectionId) return;

    setValue((prev) =>
      prev.includes(activeSectionId) ? prev : [...prev, activeSectionId],
    );
  }, [activeSectionId]);

  return (
    <div className="flex min-h-0 flex-col overflow-hidden border-r">
      <p className="shrink-0 p-5 text-center font-semibold">
        {courseQuery.data?.title}
      </p>

      <ScrollArea className="min-h-0 flex-1">
        {courseQuery.isPending || (courseId && progressQuery.isPending) ? (
          <p className="p-4 text-sm text-muted-foreground">
            Đang tải chương trình học...
          </p>
        ) : courseQuery.isError || progressQuery.isError ? (
          <p className="p-4 text-sm text-destructive">
            Không thể tải chương trình học hoặc tiến độ.
          </p>
        ) : (
          <Accordion multiple value={value} onValueChange={setValue}>
            {curriculum.map((section) => (
              <AccordionItem key={section._id} value={section._id}>
                <AccordionTrigger className="p-4">
                  {section.position}. {section.title}
                </AccordionTrigger>

                <AccordionContent className="space-y-1 px-3">
                  {section.lessons.map((lesson) => {
                    const isCompleted = completedLessonIds.has(lesson._id);
                    const isNextLesson = lesson._id === nextLessonId;
                    const isActive = lesson._id === id;

                    const isLocked = !isCompleted && !isNextLesson;

                    const className = cn(
                      "flex min-h-12 items-center gap-3 rounded-md px-3 py-3 text-sm transition-colors",
                      isLocked
                        ? "cursor-not-allowed text-muted-foreground opacity-60"
                        : "hover:bg-muted",
                      isActive &&
                        !isLocked &&
                        "bg-violet-100 font-medium text-violet-700",
                    );

                    const content = (
                      <>
                        <span className="min-w-0 flex-1">
                          {section.position}.{lesson.position} {lesson.title}
                        </span>

                        {isCompleted ? (
                          <CheckCircle2
                            className="size-4 shrink-0 text-green-600"
                            aria-label="Đã hoàn thành"
                          />
                        ) : isLocked ? (
                          <LockKeyhole
                            className="size-4 shrink-0"
                            aria-label="Bài học bị khóa"
                          />
                        ) : null}
                      </>
                    );

                    if (isLocked) {
                      return (
                        <div
                          key={lesson._id}
                          className={className}
                          aria-disabled="true"
                        >
                          {content}
                        </div>
                      );
                    }

                    return (
                      <Link
                        key={lesson._id}
                        href={`/hoc-vien/learning/${slug}/${lesson._id}`}
                        className={className}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {content}
                      </Link>
                    );
                  })}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        )}
      </ScrollArea>
    </div>
  );
};

export default LearningSidebar;
