import TeacherPage from "../page";

export default function Page() {
  // ส่ง searchParams เพื่อกรองเฉพาะงานที่รอตรวจ
  return <TeacherPage searchParams={{ status: "PENDING" }} />;
}