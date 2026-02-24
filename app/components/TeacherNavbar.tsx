"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";

/* ─── ICONS ─── */
const GridIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
    <rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>
  </svg>
);
const ClockIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const CheckIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const XIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
);
const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </svg>
);

const navItems = [
  { label: "Dashboard", path: "/teacher",          icon: <GridIcon />,  color: "slate" },
  { label: "Pending",   path: "/teacher/pending",  icon: <ClockIcon />, color: "amber" },
  { label: "Approved",  path: "/teacher/approved", icon: <CheckIcon />, color: "teal"  },
  { label: "Rejected",  path: "/teacher/rejected", icon: <XIcon />,     color: "red"   },
  { label: "Profile",   path: "/teacher/profile",  icon: <UserIcon />,  color: "slate" },
];

const colorMap: Record<string, { active: string; inactive: string }> = {
  slate: { active: "bg-slate-700 text-white shadow-md dark:bg-slate-600",          inactive: "text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-slate-200" },
  amber: { active: "bg-amber-600 text-white shadow-md",                             inactive: "text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/30 dark:hover:text-amber-400" },
  teal:  { active: "bg-teal-600 text-white shadow-md",                              inactive: "text-slate-400 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/30 dark:hover:text-teal-400" },
  red:   { active: "bg-red-600 text-white shadow-md",                               inactive: "text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 dark:hover:text-red-400" },
};

export default function TeacherNavbar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-20 lg:w-24 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col items-center py-8 z-50 shadow-sm transition-colors duration-300">
      <Link
        href="/teacher"
        className="mb-10 h-12 w-12 bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110"
      >
        <span className="text-white font-bold text-lg">P</span>
      </Link>

      <nav className="flex flex-col gap-6 flex-1">
        {navItems.map(({ label, path, icon, color }) => {
          const isActive = pathname === path;
          const styles = colorMap[color];
          return (
            <Link key={path} href={path} className="group relative flex flex-col items-center">
              <div className={`w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-300 ${isActive ? styles.active : styles.inactive}`}>
                {icon}
              </div>
              <span className="absolute left-full invisible group-hover:visible opacity-0 group-hover:opacity-100 ml-3 px-2.5 py-1 bg-slate-800 dark:bg-slate-700 text-white text-xs font-semibold rounded-md transition-all z-50 whitespace-nowrap">
                {label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Theme toggle */}
      <div className="mb-2">
        <ThemeToggle />
      </div>
    </aside>
  );
}
