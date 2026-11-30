import { apiClient } from "@/lib/api-client";
import {
  CourseLevel,
  CourseStatus,
  ICourse,
  ICourseLesson,
  ICourseParams,
  ICourseProgress,
  IMyCourse,
} from "@/types/course";
import { IPaginatedResponse, IResponse } from "@/types/response";
import { IImage } from "@/types/user";

export interface CreateCourseInput {
  title: string;
  slug: string;
  description: string;
  level: CourseLevel;
  status: CourseStatus;
  goal?: string;
}

export interface UpdateSectionInput {
  title: string;
}

export interface CreateSectionInput extends UpdateSectionInput {
  position: number;
}

export interface UpdateLessonInput {
  title: string;
  content: string;
}

export interface CreateLessonInput extends UpdateLessonInput {
  position: number;
}

export interface EnrollInput {
  userId: string;
  courseId: string;
}

export function getCourseAsync(params: ICourseParams) {
  return apiClient.get<IPaginatedResponse<ICourse>>("/courses", {
    params,
  });
}

export function createCourseAsync(payload: CreateCourseInput) {
  return apiClient.post<IResponse<ICourse>>("/admin/courses", payload);
}

export function deleteCourseAsync(id: string) {
  return apiClient.delete<IResponse<ICourse>>(`/admin/courses/${id}`);
}

export function uploadCourseThumbnailAsync(
  id: string,
  payload: { file: File },
) {
  const formData = new FormData();
  formData.append("image", payload.file);
  return apiClient.post<IImage>(`/admin/courses/${id}/thumbnail`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export function updateCourseAsync(id: string, payload: CreateCourseInput) {
  return apiClient.patch(`/admin/courses/${id}`, payload);
}

export function getCourseDetailAsync(id: string) {
  return apiClient.get<IResponse<ICourse>>(`/courses/${id}`);
}

export function createSectionAsync(id: string, payload: CreateSectionInput) {
  return apiClient.post(`/admin/courses/${id}/sections`, payload);
}

export function updateSectionAsync(id: string, payload: UpdateSectionInput) {
  return apiClient.patch(`/admin/sections/${id}`, payload);
}

export function deleteSectionAsync(id: string) {
  return apiClient.delete(`/admin/sections/${id}`);
}

export function createLessonAsync(id: string, payload: CreateSectionInput) {
  return apiClient.post(`/admin/sections/${id}/lessons`, payload);
}

export function updateLessonAsync(id: string, payload: UpdateLessonInput) {
  return apiClient.patch(`/admin/lessons/${id}`, payload);
}

export function deleteLessonAsync(id: string) {
  return apiClient.delete(`/admin/lessons/${id}`);
}

export function enrollAsync(payload: EnrollInput) {
  return apiClient.post(`/courses/${payload.courseId}/enrollments`, payload);
}

export function getMyCourseAsync() {
  return apiClient.get<IPaginatedResponse<IMyCourse>>("/me/courses");
}

export function getLessonDetailAsync(id: string) {
  return apiClient.get<IResponse<ICourseLesson>>(`/lessons/${id}`);
}

export function getCourseProgressAsync(id: string) {
  return apiClient.get<IResponse<ICourseProgress>>(
    `/courses/${id}/progress/me`,
  );
}

export function completeLessonAsync(id: string) {
  return apiClient.put(`/lessons/${id}/progress`, { completed: true });
}
