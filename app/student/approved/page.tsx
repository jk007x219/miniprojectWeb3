import StudentPage from "../page";

export default function Page() {
  // ✅ ใช้ Promise.resolve() เพื่อแปลง Object เป็น Promise
  return <StudentPage searchParams={Promise.resolve({ status: "APPROVED" })} />;
}