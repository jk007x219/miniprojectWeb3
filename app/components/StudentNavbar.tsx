//StudentNavbar.tsx
"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function StudentNavbar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "🏠 ทั้งหมด", path: "/student" },
    { name: "⏳ กำลังดำเนินการ", path: "/student/pending" },
    { name: "✅ อนุมัติแล้ว", path: "/student/approved" },
    { name: "❌ ถูกตีกลับ", path: "/student/rejected" },
    { name: "👤 โปรไฟล์", path: "/student/profile" },
  ];

  return (
    <nav className="bg-white border-b sticky top-0 z-50 shadow-sm">
      <div className="max-w-4xl mx-auto flex overflow-x-auto scrollbar-hide">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`px-5 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-all ${
              pathname === item.path
                ? "border-blue-600 text-blue-600 bg-blue-50/50"
                : "border-transparent text-gray-500 hover:text-blue-500 hover:bg-gray-50"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}