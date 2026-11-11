import TablePagination from "@/components/pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Pen, Plus, Search } from "lucide-react";
import Link from "next/link";

const CourseManagement = () => {
  const items = [
    { label: "A1", value: "A1" },
    { label: "A2", value: "A2" },
    { label: "B1", value: "B1" },
  ];
  const itemsStatus = [
    { label: "Xuất bản", value: "A1" },
    { label: "Bản nháp", value: "A2" },
    { label: "Đã ẩn", value: "B1" },
  ];
  return (
    <div className="my-10">
      <div className="flex justify-between gap-10 mb-5">
        <p className="text-2xl font-bold">Quản lý khóa học</p>
        <Link href="/admin/quan-ly-khoa-hoc/tao-moi">
          <Button className="p-5 cursor-pointer bg-[#5900C1] hover:bg-[#5900C1]/80">
            <Plus />
            Tạo khóa học
          </Button>
        </Link>
      </div>
      <div className="border rounded-lg">
        <div className="flex p-5 border-b gap-3">
          <div className="relative w-75">
            <Search className="absolute top-2 left-2 text-gray-700 size-4" />
            <Input
              placeholder="Tìm tên khóa học..."
              className="pl-8  bg-white rounded-sm"
            />
          </div>
          <Select>
            <SelectTrigger className="w-50  bg-white rounded-sm">
              <SelectValue placeholder="Tất cả trình độ" />
            </SelectTrigger>
            <SelectContent>
              {items.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select>
            <SelectTrigger className="w-50  bg-white ">
              <SelectValue placeholder="Tất cả trạng thái" />
            </SelectTrigger>
            <SelectContent>
              {itemsStatus.map((item) => (
                <SelectItem key={item.value} value={item.value}>
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="button"
            className="bg-[#5900C1] px-5 hover:bg-[#5900C1]/80"
          >
            Đặt lại
          </Button>
        </div>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="p-5">Khóa học</TableHead>
              <TableHead>Trình độ</TableHead>
              <TableHead>Nội dung</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Cập nhật</TableHead>
              <TableHead>Thao tác</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="p-5">
                <p>Tiếng Anh</p>
              </TableCell>
              <TableCell>
                <Badge className="rounded-sm">A1</Badge>
              </TableCell>
              <TableCell>
                <p>4 chương - 20 bài</p>
              </TableCell>
              <TableCell>
                <Badge className="rounded-sm">Đã xuất bản</Badge>
              </TableCell>
              <TableCell>11/11/2026</TableCell>
              <TableCell>
                <Pen />
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <div className="w-full border-t p-5">
          <TablePagination className="justify-end" />
        </div>
      </div>
    </div>
  );
};

export default CourseManagement;
