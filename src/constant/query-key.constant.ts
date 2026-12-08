import { ICourseParams } from "@/types/course";
import { IUserParams } from "@/types/user";

export const QUERY_KEYS = {
  AUTH: {
    ME: ["auth", "me"],
  },
  USERS: {
    ALL: ["users"],
    LIST: (params: IUserParams) => ["users", "list", params],
    DETAIL: (id: string) => ["users", "detail", id],
  },
  COURSES: {
    ALL: ["courses"],
    MY_COURSES: ["my-courses"],
    LIST: (params: ICourseParams) => ["courses", "list", params],
    DETAIL: (id: string) => ["courses", "detail", id],
    SECTION: (id: string) => ["courses", "section", id],
  },
  PROGRESS: {
    COURSE_PROGRESS: (id: string) => ["course-progress", id],
  },
  LESSON: {
    DETAIL: (id: string) => ["lesson", "detail", id],
  },
} as const;
