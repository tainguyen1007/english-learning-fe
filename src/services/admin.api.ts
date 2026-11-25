import { apiClient } from "@/lib/api-client";

export const getListUserAsync = () => {
  return apiClient.get("/users");
};
