import { apiClient } from "@/lib/api-client";
import { IPaginatedResponse, IResponse } from "@/types/response";
import { IImage, IUser, IUserParams, UserRole, UserStatus } from "@/types/user";

export interface UpdateProfileInput {
  fullName: string;
}

export interface CreateUserInput {
  fullName: string;
  email: string;
  password: string;
  role: UserRole;
  status: UserStatus;
}

export interface UpdateUserInput {
  fullName: string;
  role: UserRole;
  status: UserStatus;
}

export function getUserInfoAsync() {
  return apiClient.get<IResponse<IUser>>("/users/me");
}

export function uploadUserAvatarAsync(payload: { file: File }) {
  const formData = new FormData();
  formData.append("image", payload.file);
  return apiClient.post<IImage>("/users/me/avatar", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
}

export function updateProfileAsync(payload: UpdateProfileInput) {
  return apiClient.patch<IResponse<IUser>>("/users/me", payload);
}

//Admin
export function getUsersAsync(params: IUserParams) {
  return apiClient.get<IPaginatedResponse<IUser>>("/users", {
    params,
  });
}

export function createUserAsync(payload: CreateUserInput) {
  return apiClient.post("/users", payload);
}

export function updateUserAsync(id: string, payload: UpdateUserInput) {
  return apiClient.patch(`/users/${id}`, payload);
}
