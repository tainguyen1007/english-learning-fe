import { CourseLevel, CourseStatus } from "@/types/course";

export const COURSE_LEVEL_CONFIG: Record<CourseLevel, { label: string }> = {
  [CourseLevel.A1]: { label: "A1" },
  [CourseLevel.A2]: { label: "A2" },
  [CourseLevel.B1]: { label: "B1" },
  [CourseLevel.B2]: { label: "B2" },
};

export const courseLevelOptions = (
  Object.entries(COURSE_LEVEL_CONFIG) as [CourseLevel, { label: string }][]
).map(([level, config]) => ({
  value: level,
  label: config.label,
}));

export const COURSE_STATUS_CONFIG: Record<CourseStatus, { label: string }> = {
  [CourseStatus.DRAFT]: { label: "Bản nháp" },
  [CourseStatus.PUBLISHED]: {
    label: "Đã xuất bản",
  },
  [CourseStatus.ARCHIVED]: { label: "Lưu trữ" },
};

export const courseStatusOptions = (
  Object.entries(COURSE_STATUS_CONFIG) as [CourseStatus, { label: string }][]
).map(([status, config]) => ({
  value: status,
  label: config.label,
}));
