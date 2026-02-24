import TeacherPage from "../page";

export default function Page() {
  // ส่ง searchParams เพื่อกรองเฉพาะงานที่อนุมัติแล้ว
  return <TeacherPage searchParams={{ status: "APPROVED" }} />;
}