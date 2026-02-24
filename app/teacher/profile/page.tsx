import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import TeacherNavbar from "../../components/TeacherNavbar";
import TeacherProfileForm from "./TeacherProfileForm";

export default async function TeacherProfilePage() {
  const cookieStore = await cookies();
  const session = cookieStore.get('user_session');
  if (!session) redirect('/login');

  const user = JSON.parse(session.value);
  if (user.role?.toUpperCase() !== 'TEACHER') redirect('/student');

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans antialiased selection:bg-blue-100 selection:text-slate-900 overflow-x-hidden transition-colors duration-300">
      <TeacherNavbar />

      <main className="pl-28 lg:pl-32 pr-8 py-12 max-w-[1400px] mx-auto min-h-screen">

        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <h1 className="text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight leading-tight">My Profile</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">Manage your account information</p>
          </div>
          <Link href="/teacher" className="px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md active:scale-95 w-fit">
            ← Back to Dashboard
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-8 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="flex flex-col items-center pb-4 border-b border-slate-200 dark:border-slate-700">
                <div className="w-24 h-24 bg-gradient-to-br from-slate-700 to-slate-900 text-white rounded-2xl flex items-center justify-center text-4xl font-bold mb-4 shadow-md">
                  {user.name?.charAt(0)?.toUpperCase() || "T"}
                </div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{user.name || "Unknown"}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{user.email}</p>
              </div>
              <div className="space-y-3">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Teacher ID</p>
                  <p className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200">{user.id.slice(-12)}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Role</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-teal-500" />
                    <p className="text-sm font-semibold text-teal-700 dark:text-teal-400">Advisor / Teacher</p>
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
              <TeacherProfileForm user={user} />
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
