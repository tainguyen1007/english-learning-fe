import { Book, BookOpen, LayoutDashboard, User, Users } from "lucide-react";

export const SIDE_BAR_ITEM = [
  {
    title: "Khóa học của tôi",
    url: "/hoc-vien/khoa-hoc-cua-toi",
    icon: Book,
    isAdmin: false,
  },
  {
    title: "Tài khoản",
    url: "/hoc-vien/thong-tin-ca-nhan",
    icon: User,
    isAdmin: false,
  },
  {
    title: "Quản lý khóa học",
    url: "/admin/quan-ly-khoa-hoc",
    icon: BookOpen,
    isAdmin: true,
  },
  {
    title: "Người dùng",
    url: "/admin/nguoi-dung",
    icon: Users,
    isAdmin: true,
  },
  {
    title: "Tài khoản",
    url: "/admin/thong-tin-ca-nhan",
    icon: User,
    isAdmin: true,
  },
];
