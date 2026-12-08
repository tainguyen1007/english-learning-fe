import { string } from "zod";
import { IImage } from "./user";

export enum CourseLevel {
  A1 = "A1",
  A2 = "A2",
  B1 = "B1",
  B2 = "B2",
}

export enum CourseStatus {
  DRAFT = "draft",
  PUBLISHED = "published",
  ARCHIVED = "archived",
}

export interface ICourse {
  _id: string;
  title: string;
  slug: string;
  level: CourseLevel;
  status: CourseStatus;
  publishAt: string;
  description: string;
  summary: string;
  updatedAt: string;
  createdAt: string;
  curriculum: Array<ICourseSection>;
  thumbnail: IImage;
  totalSections: number;
  totalLessons: number;
  progress: {
    percent: number;
    totalLessons: number;
    completedLessons: number;
  };
}

export interface ICourseParams {
  page?: number;
  limit?: number;
  search?: string;
  level?: CourseLevel;
  status?: CourseStatus;
}

export interface ICourseSection {
  _id: string;
  courseId: string;
  title: string;
  position: number;
  lessons: Array<ICourseLesson>;
}

export interface ICourseLesson {
  _id: string;
  title: string;
  content: string;
  position: number;
}

export interface IMyCourse {
  status: string;
  userId: string;
  course: ICourse;
}

export interface ICourseProgress {
  totalLessons: number;
  nextLessonId: string | null;
  lessons: Array<{
    completed: boolean;
    comepleteAt: string;
    courseId: string;
    lessonId: string;
    _id: string;
    userId: string;
  }>;
}
