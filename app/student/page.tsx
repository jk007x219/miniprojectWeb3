// student/page.tsx — with dark mode
import { cookies } from 'next/headers';
import { projectService } from "../services/projectService";
import ProjectUploadSection from "../components/ProjectUploadSection";
import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";

export default async function StudentPage({ searchParams }: {
  searchParams: Promise<{ status?: string }> | { status?: string }
}) {
  const params = await (searchParams instanceof Promise ? searchParams : Promise.resolve(searchParams));
  const filterStatus = params?.status;
  const isSubmitOpen = 'submit' in params;

  const cookieStore = await cookies();
  const session = cookieStore.get('user_session');
  if (!session) return <div className="bg-white dark:bg-slate-950 min-h-screen" />;

  const user = JSON.parse(session.value);
  const allProjects = await projectService.getStudentProjects(user.id);

  const stats = {
    all:      allProjects.length,
    pending:  allProjects.filter((p: any) => p.status === 'PENDING').length,
    approved: allProjects.filter((p: any) => p.status === 'APPROVED').length,
    rejected: allProjects.filter((p: any) => p.status === 'REJECTED').length,
  };

  const filteredProjects = filterStatus
    ? allProjects.filter((p: any) => p.status === filterStatus)
    : allProjects;

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans selection:bg-blue-100 selection:text-slate-900 antialiased overflow-x-hidden transition-colors duration-300">

      {/* ── SIDEBAR ── */}
      <aside className="fixed left-0 top-0 bottom-0 w-20 lg:w-24 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col items-center py-8 z-50 shadow-sm transition-colors duration-300">
        <Link href="/student" className="mb-10 h-12 w-12 bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110">
          <span className="text-white font-bold text-lg">P</span>
        </Link>
        <nav className="flex flex-col gap-6 flex-1">
          <SideIcon href="/student"                  icon={<HomeIcon />}  active={!filterStatus}                label="Dashboard" color="slate" />
          <SideIcon href="/student?status=PENDING"   icon={<ClockIcon />} active={filterStatus === 'PENDING'}  label="Reviewing" color="amber" />
          <SideIcon href="/student?status=APPROVED"  icon={<CheckIcon />} active={filterStatus === 'APPROVED'} label="Success"   color="teal"  />
          <SideIcon href="/student?status=REJECTED"  icon={<XIcon />}     active={filterStatus === 'REJECTED'} label="Revision"  color="red"   />
          <SideIcon href="/student/profile"          icon={<UserIcon />}  active={false}                        label="Profile"   color="slate" />
        </nav>
        <div className="mb-2"><ThemeToggle /></div>
      </aside>

      <main className="pl-28 lg:pl-32 pr-8 py-12 max-w-[1400px] mx-auto min-h-screen">

        {/* HEADER */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <h1 className="text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight leading-tight">
              Project Hub
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">Manage and track your submissions</p>
          </div>
          <div className="flex items-center gap-6">
            <Link
              href="?submit=true"
              className="px-6 py-3 bg-slate-700 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95"
            >
              <PlusIcon /> New Submission
            </Link>
            <Link href="/student/profile" className="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-700 group cursor-pointer">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200 leading-none group-hover:text-slate-600 dark:group-hover:text-slate-400 transition-colors">
                  {user.name}
                </p>
                <p className="text-[10px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-tight mt-1">
                  ID: {user.id.slice(-8)}
                </p>
              </div>
              <div className="h-11 w-11 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-300 font-bold shadow-sm transition-all group-hover:border-slate-800 dark:group-hover:border-slate-500 group-hover:scale-105 overflow-hidden">
                {user.image ? <img src={user.image} alt="profile" className="w-full h-full object-cover" /> : user.name?.charAt(0)}
              </div>
            </Link>
          </div>
        </header>

        {/* STATS */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          <StatCard label="Total"   value={stats.all}      icon={<HomeIcon />}  color="slate" />
          <StatCard label="Pending" value={stats.pending}  icon={<ClockIcon />} color="amber" />
          <StatCard label="Approved"value={stats.approved} icon={<CheckIcon />} color="teal"  />
          <StatCard label="Revision"value={stats.rejected} icon={<XIcon />}     color="red"   />
        </section>

        {/* PROJECT GRID */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-400 uppercase tracking-widest">Your Projects</h2>
            <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProjects.length > 0 ? filteredProjects.map((project: any, idx: number) => (
              <div key={project.id} style={{ animationDelay: `${idx * 0.05}s` }}>
                <ProjectCard project={project} />
              </div>
            )) : (
              <div className="col-span-full py-24 text-center">
                <div className="inline-block p-4 rounded-lg bg-slate-100 dark:bg-slate-800 mb-4">
                  <EmptyIcon />
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">No projects yet</p>
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Create your first submission to get started</p>
              </div>
            )}
          </div>
        </div>

        {/* SUBMIT MODAL */}
        {isSubmitOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <Link href="/student" className="absolute inset-0 bg-slate-900/50 dark:bg-black/60 backdrop-blur-md" />
            <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-200 dark:border-slate-700 flex flex-col max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-gradient-to-r from-slate-50 dark:from-slate-900 to-white dark:to-slate-900 border-b border-slate-200 dark:border-slate-700 px-8 pt-8 pb-6 flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-1 w-1 rounded-full bg-slate-700 dark:bg-slate-400" />
                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">New Submission</span>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 leading-tight">Upload Project</h2>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Submit your work for review and feedback</p>
                </div>
                <Link href="/student" className="ml-4 h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center transition-all duration-200 text-slate-600 dark:text-slate-400 hover:scale-110 active:scale-95">
                  <XIcon />
                </Link>
              </div>
              <div className="p-8 flex-1">
                <ProjectUploadSection userId={user.id} />
              </div>
              <div className="sticky bottom-0 bg-gradient-to-t from-white dark:from-slate-900 via-white dark:via-slate-900 to-transparent border-t border-slate-200 dark:border-slate-700 px-8 py-4">
                <p className="text-xs text-slate-500 dark:text-slate-500 text-center leading-relaxed">
                  💡 <span className="font-semibold text-slate-600 dark:text-slate-400">Tip:</span> Make sure your file is properly named and formatted before submitting
                </p>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/* ── PROJECT CARD ── */
function ProjectCard({ project }: any) {
  const statusConfig = {
    APPROVED: { bar: "bg-teal-500",  iconBg: "bg-teal-100 dark:bg-teal-900/40",  iconColor: "text-teal-700 dark:text-teal-400",  badge: "bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800",  button: "bg-teal-600 hover:bg-teal-700 text-white" },
    REJECTED:  { bar: "bg-red-500",   iconBg: "bg-red-100 dark:bg-red-900/40",    iconColor: "text-red-700 dark:text-red-400",    badge: "bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800",    button: "bg-red-600 hover:bg-red-700 text-white" },
    PENDING:   { bar: "bg-amber-500", iconBg: "bg-amber-100 dark:bg-amber-900/40",iconColor: "text-amber-700 dark:text-amber-400",badge: "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",button: "bg-amber-600 hover:bg-amber-700 text-white" },
  };
  const config = statusConfig[project.status as keyof typeof statusConfig] || statusConfig.PENDING;

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-xl border-2 border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 hover:border-slate-400 dark:hover:border-slate-600 hover:shadow-lg flex flex-col hover:-translate-y-1">
      <div className={`h-2 w-full ${config.bar}`} />
      <div className="p-6 flex flex-col h-full">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2.5 rounded-lg transition-all group-hover:scale-110 duration-300 ${config.iconBg}`}>
            <FileIcon status={project.status} />
          </div>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-md border ${config.badge}`}>{project.status}</span>
        </div>
        <div className="flex-1 mb-4">
          <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200 mb-1 line-clamp-2">{project.title}</h3>
          <p className="text-xs text-slate-500 dark:text-slate-500 font-medium">ID: {project.id.slice(-8)}</p>
        </div>
        {project.status === 'REJECTED' && project.feedback && (
          <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <p className="text-xs text-red-700 dark:text-red-400 leading-relaxed"><span className="font-semibold">Note:</span> {project.feedback}</p>
          </div>
        )}
        <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
          <span className="text-xs text-slate-500 dark:text-slate-500 font-medium">{new Date(project.createdAt).toLocaleDateString('th-TH')}</span>
          <a href={project.fileUrl} target="_blank" className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${config.button}`}>View</a>
        </div>
      </div>
    </div>
  );
}

/* ── STAT CARD ── */
function StatCard({ label, value, icon, color }: any) {
  const colorMap: any = {
    slate: { bg: "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800", icon: "bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300" },
    amber: { bg: "bg-amber-50 dark:bg-amber-900/20 border-amber-200 dark:border-amber-800", icon: "bg-amber-200 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300" },
    teal:  { bg: "bg-teal-50 dark:bg-teal-900/20 border-teal-200 dark:border-teal-800",   icon: "bg-teal-200 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300" },
    red:   { bg: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",       icon: "bg-red-200 dark:bg-red-900/40 text-red-700 dark:text-red-300" },
  };
  const s = colorMap[color];
  return (
    <div className={`bg-white dark:bg-slate-900 p-5 rounded-xl border-2 ${s.bg} shadow-sm hover:shadow-md transition-all duration-300`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">{label}</p>
          <p className="text-3xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
        <div className={`p-2 rounded-lg ${s.icon}`}>{icon}</div>
      </div>
    </div>
  );
}

/* ── SIDE ICON ── */
function SideIcon({ href, icon, active, label, color = "slate" }: any) {
  const colorMap: any = {
    slate: { active: "bg-slate-700 text-white shadow-md",          inactive: "text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-slate-300" },
    amber: { active: "bg-amber-600 text-white shadow-md",          inactive: "text-slate-400 hover:text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/30 dark:hover:text-amber-400" },
    teal:  { active: "bg-teal-600 text-white shadow-md",           inactive: "text-slate-400 hover:text-teal-600 hover:bg-teal-50 dark:hover:bg-teal-900/30 dark:hover:text-teal-400" },
    red:   { active: "bg-red-600 text-white shadow-md",            inactive: "text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30 dark:hover:text-red-400" },
  };
  return (
    <Link href={href} className="group relative flex flex-col items-center">
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-300 ${active ? colorMap[color].active : colorMap[color].inactive}`}>
        {icon}
      </div>
      <span className="absolute left-full invisible group-hover:visible opacity-0 group-hover:opacity-100 ml-3 px-2.5 py-1 bg-slate-800 dark:bg-slate-700 text-white text-xs font-semibold rounded-md transition-all z-50 whitespace-nowrap">
        {label}
      </span>
    </Link>
  );
}

/* ── ICONS ── */
const HomeIcon  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>;
const ClockIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
const CheckIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const XIcon     = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>;
const PlusIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const UserIcon  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>;
const EmptyIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-slate-400"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>;
const FileIcon  = ({ status }: any) => {
  const colors: any = { APPROVED: '#14b8a6', REJECTED: '#ef4444', PENDING: '#b45309' };
  return <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={colors[status]} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>;
};
