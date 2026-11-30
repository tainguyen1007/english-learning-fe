export enum UserStatus {
  ACTIVE = "active",
  BLOCKED = "blocked",
}

export enum UserRole {
  STUDENT = "student",
  ADMIN = "admin",
}

export interface IUser {
  _id: string;
  avatar: IImage;
  fullName: string;
  email: string;
  status: UserStatus;
  role: UserRole;
  createdAt: string;
  updatedAt: string;
}

export interface IImage {
  bytes: number;
  width: number;
  heigth: number;
  publicId: string;
  url: string;
  format: string;
}

export interface IUserParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: UserRole;
  status?: UserStatus;
}
