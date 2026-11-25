export interface IResponse<T> {
  data: T;
}

export interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IPaginatedResponse<T> extends IResponse<T[]> {
  pagination: IPagination;
}
