import axios from "axios";

interface IErrorResponse {
  error: string;
}

export function getErrorMessage(
  error: unknown,
  fallback = "Đã xảy ra lỗi",
): string {
  if (axios.isAxiosError<IErrorResponse>(error)) {
    return error.response?.data?.error ?? fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}
