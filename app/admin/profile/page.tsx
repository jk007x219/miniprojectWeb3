"use client"
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { updateUserProfile } from "../../controllers/authController";
import Cookies from "js-cookie";
import ThemeToggle from "../../components/ThemeToggle";

const ShieldIcon  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const UserIcon    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>;
const LogoutIcon  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
const EyeIcon     = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>;
const EyeOffIcon  = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>;
const SaveIcon    = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>;
const SpinnerIcon = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>;

function SideIcon({ href, icon, active, label }: any) {
  return (
    <Link href={href} className="group relative flex flex-col items-center">
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-300 ${active ? "bg-slate-700 dark:bg-slate-600 text-white shadow-md" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-slate-200"}`}>{icon}</div>
      <span className="absolute left-full invisible group-hover:visible opacity-0 group-hover:opacity-100 ml-3 px-2.5 py-1 bg-slate-800 dark:bg-slate-700 text-white text-xs font-semibold rounded-md transition-all z-50 whitespace-nowrap pointer-events-none">{label}</span>
    </Link>
  );
}

function Toast({ msg, type, onClose }: { msg: string; type: "success" | "error" | "loading"; onClose: () => void }) {
  const cfg = {
    success: { border: "border-teal-200 dark:border-teal-700", icon: "bg-teal-500", text: "text-teal-900 dark:text-teal-300", sub: "bg-teal-50 dark:bg-teal-900/40 text-teal-700", label: "สำเร็จ",              spin: false },
    error:   { border: "border-red-200 dark:border-red-700",   icon: "bg-red-500",  text: "text-red-900 dark:text-red-300",   sub: "bg-red-50 dark:bg-red-900/40 text-red-700",   label: "ผิดพลาด",            spin: false },
    loading: { border: "border-blue-200 dark:border-blue-700", icon: "bg-blue-500", text: "text-blue-900 dark:text-blue-300", sub: "bg-blue-50 dark:bg-blue-900/40 text-blue-700", label: "กำลังประมวลผล...", spin: true },
  }[type];
  return (
    <div className="fixed top-6 right-6 z-[200] animate-in slide-in-from-top-4">
      <div className={`flex items-center gap-4 px-5 py-4 rounded-xl shadow-lg border ${cfg.border} bg-white dark:bg-slate-900`}>
        <div className={`w-8 h-8 rounded-full ${cfg.icon} flex items-center justify-center text-white text-sm font-bold ${cfg.spin ? "animate-spin" : ""}`}>{type === "success" ? "✓" : type === "error" ? "✕" : "↻"}</div>
        <div>
          <p className={`text-sm font-bold ${cfg.text}`}>{msg}</p>
          <span className={`text-xs px-2 py-0.5 rounded ${cfg.sub}`}>{cfg.label}</span>
        </div>
        {type !== "loading" && <button onClick={onClose} className="ml-2 text-slate-400 hover:text-slate-600 text-xs">✕</button>}
      </div>
    </div>
  );
}

export default function AdminProfilePage() {
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" | "loading" } | null>(null);
  const router = useRouter();

  const showToast = (msg: string, type: "success" | "error" | "loading") => { setToast({ msg, type }); if (type !== "loading") setTimeout(() => setToast(null), 3500); };

  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) { const parsed = JSON.parse(saved); setUser(parsed); setName(parsed.name); }
  }, []);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true); showToast("กำลังบันทึกข้อมูล...", "loading");
    try {
      const result = await updateUserProfile(user.id, name, newPassword || undefined);
      if (!result.success) throw new Error(result.error);
      localStorage.setItem("user", JSON.stringify(result.user));
      showToast("อัปเดตข้อมูลสำเร็จ!", "success");
      setNewPassword("");
    } catch (err: any) { showToast(err.message || "เกิดข้อผิดพลาด", "error"); }
    finally { setLoading(false); }
  };

  const handleLogout = () => {
    if (confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) { Cookies.remove("user_session"); localStorage.clear(); router.push("/login"); }
  };

  if (!user) return (
    <div className="min-h-screen bg-white dark:bg-slate-950 flex items-center justify-center transition-colors duration-300">
      <div className="w-6 h-6 border-2 border-slate-300 border-t-slate-700 rounded-full animate-spin" />
    </div>
  );

  const inputCls = "w-full px-4 py-3 border-2 rounded-xl text-sm outline-none transition-all";

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans antialiased overflow-x-hidden transition-colors duration-300">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <aside className="fixed left-0 top-0 bottom-0 w-20 lg:w-24 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col items-center py-8 z-50 shadow-sm transition-colors duration-300">
        <Link href="/admin/manage-users" className="mb-10 h-12 w-12 bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110">
          <span className="text-white"><ShieldIcon /></span>
        </Link>
        <nav className="flex flex-col gap-6 flex-1">
          <SideIcon href="/admin/manage-users" icon={<UserIcon />}   active={false} label="Manage Users" />
          <SideIcon href="/admin/profile"      icon={<ShieldIcon />} active={true}  label="Admin Profile" />
        </nav>
        <div className="mb-3"><ThemeToggle /></div>
        <button onClick={handleLogout} className="group relative flex flex-col items-center">
          <div className="w-11 h-11 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition-all duration-300"><LogoutIcon /></div>
          <span className="absolute left-full invisible group-hover:visible opacity-0 group-hover:opacity-100 ml-3 px-2.5 py-1 bg-slate-800 dark:bg-slate-700 text-white text-xs font-semibold rounded-md transition-all z-50 whitespace-nowrap pointer-events-none">ออกจากระบบ</span>
        </button>
      </aside>

      <main className="pl-28 lg:pl-32 pr-8 py-12 max-w-[1400px] mx-auto min-h-screen">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="h-1 w-1 rounded-full bg-slate-700 dark:bg-slate-400" />
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Admin Panel</span>
            </div>
            <h1 className="text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight leading-tight">My Profile</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">จัดการข้อมูลบัญชีแอดมิน</p>
          </div>
          <Link href="/admin/manage-users" className="px-6 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-2 shadow-sm hover:shadow-md active:scale-95 w-fit">
            ← Back to Manage Users
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-8 shadow-sm hover:shadow-md transition-all space-y-4">
              <div className="flex flex-col items-center pb-4 border-b border-slate-200 dark:border-slate-700">
                <div className="w-24 h-24 bg-gradient-to-br from-slate-700 to-slate-900 text-white rounded-2xl flex items-center justify-center mb-4 shadow-md">
                  <ShieldIcon />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{user.name}</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{user.email}</p>
              </div>
              <div className="space-y-3">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Admin ID</p>
                  <p className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200">{user.id?.slice(-12)}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Role</p>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-slate-700 dark:bg-slate-400" />
                    <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Administrator</p>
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
              <form onSubmit={handleUpdate} className="space-y-5">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Email (แก้ไขไม่ได้)</label>
                  <input type="text" disabled value={user.email} className={`${inputCls} border-slate-100 dark:border-slate-700 text-slate-400 dark:text-slate-500 bg-slate-50 dark:bg-slate-800 cursor-not-allowed`} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Full Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className={`${inputCls} border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 bg-slate-50 dark:bg-slate-800 focus:border-slate-600 dark:focus:border-slate-400 focus:ring-2 focus:ring-slate-100 dark:focus:ring-slate-800 focus:bg-white dark:focus:bg-slate-700`} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">New Password</label>
                  <div className="relative">
                    <input type={showPassword ? "text" : "password"} placeholder="ปล่อยว่างถ้าไม่เปลี่ยน" value={newPassword} onChange={(e) => setNewPassword(e.target.value)}
                      className={`${inputCls} pr-12 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 bg-slate-50 dark:bg-slate-800 focus:border-slate-600 dark:focus:border-slate-400 focus:ring-2 focus:ring-slate-100 dark:focus:ring-slate-800 focus:bg-white dark:focus:bg-slate-700`} />
                    <button type="button" onClick={() => setShowPassword(v => !v)} tabIndex={-1} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                      {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                  <p className="text-xs text-slate-400 dark:text-slate-500">ใช้อย่างน้อย 8 ตัวอักษรเพื่อความปลอดภัย</p>
                </div>
                <div className="pt-4 space-y-3 border-t border-slate-200 dark:border-slate-700">
                  <button type="submit" disabled={loading || !name.trim()}
                    className="w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-700 dark:hover:bg-slate-600 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed disabled:translate-y-0">
                    {loading ? <><SpinnerIcon /> บันทึก...</> : <><SaveIcon /> บันทึกข้อมูล</>}
                  </button>
                  <button type="button" onClick={handleLogout} className="w-full py-3 rounded-xl text-sm font-bold bg-white dark:bg-slate-800 text-red-600 dark:text-red-400 border-2 border-red-200 dark:border-red-900 hover:bg-red-50 dark:hover:bg-red-950/40 hover:border-red-300 active:scale-95 transition-all">
                    ออกจากระบบ
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
