import { BookOpenText, Pen } from "lucide-react";
import CourseLessonDialog from "./course-lesson-dialog";
import CourseSectionDialog from "./course-section-dialog";

const CourseLesson = () => {
  return (
    <div>
      <div className="border rounded-lg ">
        <div className="flex justify-between items-center p-5">
          <div className="flex gap-2 items-center">
            <div className="px-2 rounded-sm border-">1</div>
            <p>Tiếng Anh</p>
          </div>{" "}
          <CourseSectionDialog action="edit" />
        </div>
        <div className="border-y">
          <div className="flex justify-between items-center p-5">
            <p className="flex items-center gap-2">
              <BookOpenText size={14} /> Bài học
            </p>
            <CourseLessonDialog action="edit" />
          </div>
        </div>
        <div>
          <div className="p-5">
            <CourseLessonDialog action="create" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseLesson;
