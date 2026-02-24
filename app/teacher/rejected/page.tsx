import TeacherPage from "../page";

export default function Page() {
  // ส่ง searchParams เพื่อกรองเฉพาะงานที่ตีกลับ
  return <TeacherPage searchParams={{ status: "REJECTED" }} />;
}