import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import ProfileForm from "./ProfileForm";
import ThemeToggle from "../../components/ThemeToggle";

export default async function StudentProfilePage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('user_session');
  if (!session) redirect('/login');

  const user = JSON.parse(session.value);

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans selection:bg-blue-100 selection:text-slate-900 antialiased overflow-x-hidden transition-colors duration-300">

      {/* SIDEBAR */}
      <aside className="fixed left-0 top-0 bottom-0 w-20 lg:w-24 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col items-center py-8 z-50 shadow-sm transition-colors duration-300">
        <Link href="/student" className="mb-10 h-12 w-12 bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110">
          <span className="text-white font-bold text-lg">P</span>
        </Link>
        <nav className="flex flex-col gap-6 flex-1">
          {[
            { href: "/student",                 icon: <GridIcon />,  active: false, label: "Dashboard", color: "slate" },
            { href: "/student?status=PENDING",  icon: <ClockIcon />, active: false, label: "Reviewing", color: "amber" },
            { href: "/student?status=APPROVED", icon: <CheckIcon />, active: false, label: "Success",   color: "teal"  },
            { href: "/student?status=REJECTED", icon: <XIcon />,     active: false, label: "Revision",  color: "red"   },
            { href: "/student/profile",         icon: <UserIcon />,  active: true,  label: "Profile",   color: "slate" },
          ].map((item) => <SideIcon key={item.href} {...item} />)}
        </nav>
        <div className="mb-2"><ThemeToggle /></div>
      </aside>

      <main className="pl-28 lg:pl-32 pr-8 py-12 max-w-[1400px] mx-auto min-h-screen">

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <h1 className="text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight leading-tight">My Profile</h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-medium">Manage your account information</p>
          </div>
          <Link href="/student" className="px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md active:scale-95 w-fit">
            ← Back to Projects
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-8 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="flex flex-col items-center pb-4 border-b border-slate-200 dark:border-slate-700">
                <div className="w-24 h-24 bg-gradient-to-br from-slate-700 to-slate-900 text-white rounded-2xl flex items-center justify-center text-4xl font-bold mb-4 shadow-md">
                  {user.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{user.name || "Unknown"}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{user.email}</p>
              </div>
              <div className="space-y-3">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Student ID</p>
                  <p className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200">{user.id.slice(-12)}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Account Status</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-teal-500" />
                    <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">Active</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-8 shadow-sm hover:shadow-md transition-all">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-200 dark:border-slate-700 mb-6">
                <div className="h-8 w-1 rounded-full bg-slate-700 dark:bg-slate-400" />
                <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">Edit Information</h3>
              </div>
              <ProfileForm user={user} />
            </div>
          </div>
        </div>

        {/* Info box */}
        <div className="bg-gradient-to-r from-blue-50 to-slate-50 dark:from-blue-950/40 dark:to-slate-900 border border-blue-200 dark:border-blue-900 rounded-xl p-6">
          <p className="text-sm font-bold text-blue-900 dark:text-blue-300 flex items-center gap-2 mb-2">💡 Security Reminder</p>
          <ul className="text-sm text-slate-700 dark:text-slate-400 space-y-1">
            <li>✓ Keep your password secure and never share it with others</li>
            <li>✓ Log out when using shared devices</li>
            <li>✓ Update your information if anything changes</li>
          </ul>
        </div>
      </main>
    </div>
  );
}

function SideIcon({ href, icon, active, label, color = "slate" }: any) {
  const colorMap: any = {
    slate: { active: "bg-slate-700 dark:bg-slate-600 text-white shadow-md", inactive: "text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-slate-300" },
    amber: { active: "bg-amber-500 text-white shadow-md",                   inactive: "text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/30 dark:hover:text-amber-400" },
    teal:  { active: "bg-teal-600 text-white shadow-md",                    inactive: "text-slate-400 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/30 dark:hover:text-teal-400" },
    red:   { active: "bg-red-500 text-white shadow-md",                     inactive: "text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 dark:hover:text-red-400" },
  };
  return (
    <Link href={href} className="group relative flex flex-col items-center">
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-300 ${active ? colorMap[color].active : colorMap[color].inactive}`}>
        {icon}
      </div>
      <span className="absolute left-full invisible group-hover:visible opacity-0 group-hover:opacity-100 ml-3 px-2.5 py-1 bg-slate-800 dark:bg-slate-700 text-white text-xs font-semibold rounded-md transition-all z-50 whitespace-nowrap pointer-events-none">
        {label}
      </span>
    </Link>
  );
}

const GridIcon  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>;
const ClockIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const CheckIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const XIcon     = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const UserIcon  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>;
