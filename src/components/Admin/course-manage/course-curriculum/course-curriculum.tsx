import { BookOpenText, Pen } from "lucide-react";
import CourseLessonDialog from "./course-lesson-dialog";
import CourseSectionDialog from "./course-section-dialog";
import { ICourse, ICourseSection } from "@/types/course";
import DeleteAlertDialog from "../../delete-alert-dialog";
import { toast } from "sonner";
import { useDeleteLesson, useDeleteSection } from "@/hooks/use-course";
import { getErrorMessage } from "@/helpers/get-error-message";

const CourseCurriculum = ({ course }: { course: ICourse }) => {
  const deleteLesson = useDeleteLesson();
  const deleteSection = useDeleteSection();
  const curriculum = course.curriculum || [];
  const handleDelete = (id: string, type: "lesson" | "section") => {
    if (!id) return;
    (type === "lesson" ? deleteLesson : deleteSection).mutate(
      { id: id },
      {
        onSuccess: () => {
          toast.success("Xóa thành công");
        },

        onError: (error) => {
          toast.error(getErrorMessage(error, "Xóa thất bại"));
        },
      },
    );
  };

  return (
    <div className="space-y-4 mt-4">
      {curriculum &&
        curriculum.length > 0 &&
        curriculum.map((section) => {
          return (
            <div key={section._id} className="border rounded-lg">
              <div className="flex justify-between items-center p-5">
                <div className="flex gap-2 items-center">
                  <div className="px-2 rounded-sm border-">
                    {section.position}
                  </div>
                  <p>{section.title}</p>
                </div>
                <div className="flex gap-3">
                  <CourseSectionDialog action="edit" courseId={course._id} />
                  <DeleteAlertDialog
                    handleDelete={() => handleDelete(section._id, "section")}
                  />
                </div>
              </div>
              <div className="border-y">
                {section.lessons &&
                  section.lessons.length > 0 &&
                  section.lessons.map((lesson) => {
                    return (
                      <div
                        key={lesson._id}
                        className="flex justify-between items-center p-5 border-b last:border-b-0"
                      >
                        <p className="flex items-center gap-2">
                          <BookOpenText size={14} /> {lesson.title}
                        </p>
                        <div className="flex gap-3">
                          <CourseLessonDialog
                            action="edit"
                            lessons={section.lessons}
                            lessonDetail={lesson}
                            sectionId={section._id}
                          />
                          <DeleteAlertDialog
                            handleDelete={() =>
                              handleDelete(lesson._id, "lesson")
                            }
                          />
                        </div>
                      </div>
                    );
                  })}
                {section.lessons && section.lessons.length <= 0 && (
                  <div className="py-10 w-full flex justify-center items-center">
                    Chưa có bài học trong chương này.
                  </div>
                )}
              </div>
              <div>
                <div className="p-5">
                  <CourseLessonDialog
                    action="create"
                    sectionId={section._id}
                    lessons={section.lessons}
                  />
                </div>
              </div>
            </div>
          );
        })}
    </div>
  );
};

export default CourseCurriculum;
