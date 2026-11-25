import { apiClient } from "@/lib/api-client";
import { IResponse } from "@/types/response";

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface LoginData {
  token: string;
  expiresIn: number;
  data: {
    _id: string;
  };
}

export function loginAsync(payload: LoginInput) {
  return apiClient.post<LoginData>("/auth/login", payload);
}

export function registerAsync(payload: RegisterInput) {
  return apiClient.post<IResponse<any>>("/auth/register", payload);
}
