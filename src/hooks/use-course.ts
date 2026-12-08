import { QUERY_KEYS } from "@/constant/query-key.constant";
import { preloadImage } from "@/helpers/preload-image";
import {
  createCourseAsync,
  getCourseDetailAsync,
  getCourseAsync,
  createSectionAsync,
  createLessonAsync,
  updateLessonAsync,
  UpdateLessonInput,
  CreateLessonInput,
  CreateSectionInput,
  updateSectionAsync,
  deleteLessonAsync,
  deleteSectionAsync,
  updateCourseAsync,
  CreateCourseInput,
  uploadCourseThumbnailAsync,
  enrollAsync,
  EnrollInput,
  getMyCourseAsync,
  getLessonDetailAsync,
  completeLessonAsync,
  getCourseProgressAsync,
  deleteCourseAsync,
} from "@/services/course.api";
import { ICourse, ICourseParams } from "@/types/course";
import { IImage } from "@/types/user";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

function useCourses(params: ICourseParams) {
  return useQuery({
    queryKey: QUERY_KEYS.COURSES.LIST(params),
    queryFn: async () => {
      const response = await getCourseAsync(params);
      return response.data;
    },
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}

function useMyCourses() {
  return useQuery({
    queryKey: QUERY_KEYS.COURSES.MY_COURSES,
    queryFn: async () => {
      const response = await getMyCourseAsync();
      return response.data;
    },
    placeholderData: keepPreviousData,
    staleTime: 60 * 1000,
  });
}

function useCreateCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateCourseInput) => {
      const response = await createCourseAsync(data);
      return response.data.data;
    },

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USERS.ALL,
      });
    },
  });
}

function useDeleteCourse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => deleteCourseAsync(id),

    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.USERS.ALL,
      });
    },
  });
}

function useUploadCourseThumbnail() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
      slug,
    }: {
      id: string;
      data: { file: File };
      slug: string;
    }) => uploadCourseThumbnailAsync(id, data),

    onSuccess: async (result, { slug }) => {
      const thumbnail = result.data.data.thumbnail as IImage;
      await preloadImage(thumbnail.url).catch(() => {});
      queryClient.setQueryData<ICourse>(
        QUERY_KEYS.COURSES.DETAIL(slug),
        (oldCourse) => {
          if (!oldCourse) return oldCourse;

          return {
            ...oldCourse,
            thumbnail,
          };
        },
      );
    },
  });
}

function useUpdateCourse() {
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateCourseInput }) =>
      updateCourseAsync(id, data),
  });
}

function useCourseDetail(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.COURSES.DETAIL(id),
    queryFn: async () => {
      const response = await getCourseDetailAsync(id);
      return response.data.data;
    },
    enabled: !!id,
    staleTime: 60 * 1000,
  });
}

function useEnroll() {
  return useMutation({
    mutationFn: (payload: EnrollInput) => enrollAsync(payload),
  });
}

function useCreateSection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateSectionInput }) =>
      createSectionAsync(id, data),
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.COURSES.ALL,
      });
    },
  });
}

function useUpdateSection() {
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLessonInput }) =>
      updateSectionAsync(id, data),
  });
}

function useDeleteSection() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string }) => deleteSectionAsync(id),
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.COURSES.ALL,
      });
    },
  });
}

function useCreateLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateLessonInput }) =>
      createLessonAsync(id, data),
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.COURSES.ALL,
      });
    },
  });
}

function useUpdateLesson() {
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateLessonInput }) =>
      updateLessonAsync(id, data),
  });
}

function useDeleteLesson() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string }) => deleteLessonAsync(id),
    onSuccess: () => {
      return queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.COURSES.ALL,
      });
    },
  });
}

function useLessonDetail(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.LESSON.DETAIL(id),
    queryFn: async () => {
      const response = await getLessonDetailAsync(id);
      return response.data.data;
    },
    enabled: !!id,
    staleTime: 60 * 1000,
  });
}

function useCourseProgress(id: string) {
  return useQuery({
    queryKey: QUERY_KEYS.PROGRESS.COURSE_PROGRESS(id),
    queryFn: async () => {
      const response = await getCourseProgressAsync(id);
      return response.data.data;
    },
    enabled: !!id,
    staleTime: 60 * 1000,
  });
}

function useCompleteLesson(courseId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string }) => completeLessonAsync(id),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.PROGRESS.COURSE_PROGRESS(courseId),
      });
    },
  });
}

export {
  useCourses,
  useMyCourses,
  useCreateCourse,
  useDeleteCourse,
  useEnroll,
  useUploadCourseThumbnail,
  useUpdateCourse,
  useCourseDetail,
  useCreateSection,
  useUpdateSection,
  useDeleteSection,
  useCreateLesson,
  useUpdateLesson,
  useDeleteLesson,
  useLessonDetail,
  useCourseProgress,
  useCompleteLesson,
};
