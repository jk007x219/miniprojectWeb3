import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { projectService } from "../services/projectService";
import TeacherNavbar from "../components/TeacherNavbar";
import Link from 'next/link';
import ProjectAccordionList from "../components/ProjectAccordionList";

export default async function TeacherPage({ searchParams }: { searchParams: { status?: string } }) {
  const cookieStore = await cookies();
  const session = cookieStore.get('user_session');
  if (!session) redirect('/login');

  const user = JSON.parse(session.value);
  if (user.role?.toUpperCase() !== 'TEACHER') redirect('/student');

  const filterStatus = searchParams.status;
  const allProjects = await projectService.getAdvisorProjects(user.id);
  const projects = filterStatus ? allProjects.filter((p: any) => p.status === filterStatus) : allProjects;

  const stats = {
    all:      allProjects.length,
    pending:  allProjects.filter((p: any) => p.status === 'PENDING').length,
    approved: allProjects.filter((p: any) => p.status === 'APPROVED').length,
    rejected: allProjects.filter((p: any) => p.status === 'REJECTED').length,
  };

  const pageTitle =
    filterStatus === 'PENDING'  ? 'Pending Review' :
    filterStatus === 'APPROVED' ? 'Approved'        :
    filterStatus === 'REJECTED' ? 'Rejected'        : 'Dashboard';

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans antialiased selection:bg-blue-100 selection:text-slate-900 overflow-x-hidden transition-colors duration-300">
      <TeacherNavbar />

      <main className="pl-28 lg:pl-32 pr-8 py-12 max-w-[1400px] mx-auto min-h-screen">

        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-1 w-1 rounded-full bg-slate-700 dark:bg-slate-400" />
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                {filterStatus ? filterStatus.toLowerCase() : 'overview'}
              </span>
            </div>
            <h1 className="text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight leading-tight">{pageTitle}</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">
              สวัสดีครับ อ. <span className="font-semibold text-slate-700 dark:text-slate-300">{user.name}</span>
            </p>
          </div>

          <Link href="/teacher/profile" className="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-700 group cursor-pointer">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-none group-hover:text-slate-600 dark:group-hover:text-slate-400 transition-colors">{user.name}</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-tight mt-1">TEACHER · {user.id.slice(-8)}</p>
            </div>
            <div className="h-11 w-11 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 font-bold shadow-sm transition-all group-hover:border-slate-800 dark:group-hover:border-slate-500 group-hover:scale-105 overflow-hidden">
              {user.image ? <img src={user.image} alt="profile" className="w-full h-full object-cover" /> : user.name?.charAt(0)}
            </div>
          </Link>
        </header>

        {/* STATS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <StatCard href="/teacher"                  label="Total"    value={stats.all}      color="slate" active={!filterStatus} />
          <StatCard href="/teacher?status=PENDING"   label="Pending"  value={stats.pending}  color="amber" active={filterStatus === 'PENDING'} />
          <StatCard href="/teacher?status=APPROVED"  label="Approved" value={stats.approved} color="teal"  active={filterStatus === 'APPROVED'} />
          <StatCard href="/teacher?status=REJECTED"  label="Rejected" value={stats.rejected} color="red"   active={filterStatus === 'REJECTED'} />
        </section>

        {/* LIST */}
        <div className="space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-400 uppercase tracking-widest whitespace-nowrap">Project Submissions</h2>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
            <span className="text-xs font-bold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">{projects.length} รายการ</span>
          </div>

          {projects.length === 0 ? (
            <div className="py-24 text-center bg-white dark:bg-slate-900 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-700">
              <div className="inline-flex p-5 rounded-2xl bg-slate-100 dark:bg-slate-800 mb-4">
                <EmptyIcon />
              </div>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">ไม่พบโครงงาน</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">ยังไม่มีนิสิตส่งงานในที่ปรึกษาของคุณ</p>
            </div>
          ) : (
            <ProjectAccordionList projects={projects} />
          )}
        </div>
      </main>
    </div>
  );
}

function StatCard({ href, label, value, color, active }: { href: string; label: string; value: number; color: string; active: boolean }) {
  const colorMap: Record<string, { base: string; act: string; label: string }> = {
    slate: { base: "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-slate-400 dark:hover:border-slate-500",   act: "bg-slate-800 dark:bg-slate-700 border-slate-800 dark:border-slate-600",  label: "text-slate-500 dark:text-slate-400" },
    amber: { base: "bg-white dark:bg-slate-900 border-amber-200 dark:border-amber-800/60 hover:border-amber-400 dark:hover:border-amber-600", act: "bg-amber-500 dark:bg-amber-600 border-amber-500 dark:border-amber-600",  label: "text-amber-600 dark:text-amber-400" },
    teal:  { base: "bg-white dark:bg-slate-900 border-teal-200  dark:border-teal-800/60  hover:border-teal-400  dark:hover:border-teal-600",  act: "bg-teal-600  dark:bg-teal-700  border-teal-600  dark:border-teal-700",   label: "text-teal-600  dark:text-teal-400" },
    red:   { base: "bg-white dark:bg-slate-900 border-red-200   dark:border-red-800/60   hover:border-red-400   dark:hover:border-red-600",   act: "bg-red-500   dark:bg-red-600   border-red-500   dark:border-red-600",    label: "text-red-600   dark:text-red-400" },
  };
  const c = colorMap[color];
  return (
    <Link href={href} className={`p-5 rounded-xl border-2 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 active:scale-95 ${active ? c.act : c.base}`}>
      <p className={`text-xs font-bold uppercase tracking-wider mb-2 ${active ? 'text-white/60' : c.label}`}>{label}</p>
      <p className={`text-3xl font-bold tracking-tight ${active ? 'text-white' : 'text-slate-800 dark:text-slate-100'}`}>{value}</p>
    </Link>
  );
}

const EmptyIcon = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-400 dark:text-slate-500">
    <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/>
    <polyline points="13 2 13 9 20 9"/>
    <line x1="9" y1="14" x2="15" y2="14"/><line x1="9" y1="17" x2="13" y2="17"/>
  </svg>
);
