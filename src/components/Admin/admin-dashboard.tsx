import { Book, NotebookText, StickyNoteCheck, Users } from "lucide-react";
import { Card, CardAction, CardHeader } from "../ui/card";

const AdminDashoard = () => {
  return (
    <div className="my-10 flex justify-center gap-10">
      <Card className="w-75 py-5!">
        <CardHeader>
          <p>Tổng số khóa học</p>
          <p className="text-3xl">6</p>
          <CardAction>
            <Book />
          </CardAction>
        </CardHeader>
      </Card>
      <Card className="w-75 py-5!">
        <CardHeader>
          <p>Học viên</p>
          <p className="text-3xl">6</p>
          <CardAction>
            <Users />
          </CardAction>
        </CardHeader>
      </Card>
      <Card className="w-75 py-5!">
        <CardHeader>
          <p>Lượt đăng ký</p>
          <p className="text-3xl">6</p>
          <CardAction>
            <StickyNoteCheck />
          </CardAction>
        </CardHeader>
      </Card>
      <Card className="w-75 py-5!">
        <CardHeader>
          <p>Bài học</p>
          <p className="text-3xl">6</p>
          <CardAction>
            <NotebookText />
          </CardAction>
        </CardHeader>
      </Card>
    </div>
  );
};

export default AdminDashoard;
