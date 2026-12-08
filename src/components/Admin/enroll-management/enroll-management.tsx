import TablePagination from "@/components/pagination";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";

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
import { Search } from "lucide-react";
import EnrollDialog from "./enroll-dialog";

const EnrollManagement = () => {
  const itemsStatus = [
    { label: "Đang học", value: "A1" },
    { label: "Hoàn thành", value: "A2" },
  ];
  return (
    <div className="my-10">
      <div className="flex justify-between gap-10 mb-5">
        <p className="text-2xl font-bold">Quản lý đăng ký học</p>
        <EnrollDialog />
      </div>
      <div className="border rounded-lg">
        <div className="flex p-5 border-b gap-3">
          <div className="relative w-75">
            <Search className="absolute top-2 left-2 text-gray-700 size-4" />
            <Input
              placeholder="Tìm tên người dùng..."
              className="pl-8  bg-white rounded-sm"
            />
          </div>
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
              <TableHead className="p-5">Người dùng</TableHead>
              <TableHead>Khóa học</TableHead>
              <TableHead>Ngày đăng ký</TableHead>
              <TableHead>Tiến độ</TableHead>
              <TableHead>Trạng thái</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="p-5">
                <p>Tài nguyễn</p>
              </TableCell>
              <TableCell>
                <p>Tiếng anh</p>
              </TableCell>
              <TableCell>
                <p>11/11/2026</p>
              </TableCell>
              <TableCell>
                <div>
                  <p className="text-sm">25%</p>
                  <Progress value={25} className="w-30" />
                </div>
              </TableCell>
              <TableCell>
                <Badge className="rounded-sm">Đang học</Badge>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
        {/* <div className="w-full border-t p-5">
              <TablePagination className="justify-end" />
            </div> */}
      </div>
    </div>
  );
};

export default EnrollManagement;
