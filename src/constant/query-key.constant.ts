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
} as const;
