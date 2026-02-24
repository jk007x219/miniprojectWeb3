import StudentPage from "../page";

export default function Page() {
  return <StudentPage searchParams={Promise.resolve({ status: "REJECTED" })} />;
}