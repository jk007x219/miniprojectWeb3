"use client"
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { createUserWithHash } from "../../controllers/authController";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import ThemeToggle from "../../components/ThemeToggle";

const PlusIcon    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const UserIcon    = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>;
const ShieldIcon  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const LogoutIcon  = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>;
const SpinnerIcon = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>;

function SideIcon({ href, icon, active, label }: any) {
  return (
    <Link href={href} className="group relative flex flex-col items-center">
      <div className={`w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-300 ${active ? "bg-slate-700 dark:bg-slate-600 text-white shadow-md" : "text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 dark:hover:text-slate-200"}`}>
        {icon}
      </div>
      <span className="absolute left-full invisible group-hover:visible opacity-0 group-hover:opacity-100 ml-3 px-2.5 py-1 bg-slate-800 dark:bg-slate-700 text-white text-xs font-semibold rounded-md transition-all z-50 whitespace-nowrap pointer-events-none">{label}</span>
    </Link>
  );
}

function Toast({ msg, type, onClose }: { msg: string; type: "success" | "error"; onClose: () => void }) {
  const cfg = {
    success: { border: "border-teal-200 dark:border-teal-700", icon: "bg-teal-500", text: "text-teal-900 dark:text-teal-300", sub: "bg-teal-50 dark:bg-teal-900/40 text-teal-700 dark:text-teal-400", label: "สำเร็จ" },
    error:   { border: "border-red-200 dark:border-red-700",   icon: "bg-red-500",  text: "text-red-900 dark:text-red-300",   sub: "bg-red-50 dark:bg-red-900/40 text-red-700 dark:text-red-400",   label: "ผิดพลาด" },
  }[type];
  return (
    <div className="fixed top-6 right-6 z-[200] animate-in slide-in-from-top-4">
      <div className={`flex items-center gap-4 px-5 py-4 rounded-xl shadow-lg border ${cfg.border} bg-white dark:bg-slate-900`}>
        <div className={`w-8 h-8 rounded-full ${cfg.icon} flex items-center justify-center text-white font-bold`}>{type === "success" ? "✓" : "✕"}</div>
        <div>
          <p className={`text-sm font-bold ${cfg.text}`}>{msg}</p>
          <span className={`text-xs px-2 py-0.5 rounded ${cfg.sub}`}>{cfg.label}</span>
        </div>
        <button onClick={onClose} className="ml-2 text-slate-400 hover:text-slate-600 text-xs">✕</button>
      </div>
    </div>
  );
}

export default function AdminCreateUserPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [teachers, setTeachers] = useState<any[]>([]);
  const [selectedTeacherId, setSelectedTeacherId] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "success" | "error" } | null>(null);
  const router = useRouter();

  const showToast = (msg: string, type: "success" | "error") => { setToast({ msg, type }); setTimeout(() => setToast(null), 3500); };
  const handleLogout = () => { Cookies.remove("user_session"); localStorage.removeItem("user"); router.push("/login"); };

  useEffect(() => {
    supabase.from('User').select('id, name').eq('role', 'TEACHER').then(({ data }) => { if (data) setTeachers(data); });
  }, []);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault(); setLoading(true);
    try {
      const result = await createUserWithHash({ id: crypto.randomUUID(), email, password, name, role, teacherId: role === "STUDENT" ? selectedTeacherId : null });
      if (!result.success) throw new Error(result.error);
      showToast(`สร้างบัญชี ${role} "${name}" สำเร็จ`, "success");
      setEmail(""); setPassword(""); setName(""); setSelectedTeacherId("");
    } catch (err: any) { showToast(err.message || "เกิดข้อผิดพลาด", "error"); }
    finally { setLoading(false); }
  };

  const inputCls = "w-full px-4 py-3 border-2 border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 text-sm outline-none focus:border-slate-600 dark:focus:border-slate-400 focus:ring-2 focus:ring-slate-100 dark:focus:ring-slate-800 transition-all bg-slate-50 dark:bg-slate-800 focus:bg-white dark:focus:bg-slate-700";

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 font-sans antialiased selection:bg-blue-100 overflow-x-hidden transition-colors duration-300">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      <aside className="fixed left-0 top-0 bottom-0 w-20 lg:w-24 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 flex flex-col items-center py-8 z-50 shadow-sm transition-colors duration-300">
        <Link href="/admin/manage-users" className="mb-10 h-12 w-12 bg-slate-800 dark:bg-slate-700 hover:bg-slate-700 dark:hover:bg-slate-600 rounded-xl flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300 hover:scale-110">
          <span className="text-white"><ShieldIcon /></span>
        </Link>
        <nav className="flex flex-col gap-6 flex-1">
          <SideIcon href="/admin/manage-users" icon={<UserIcon />}   active={true}  label="Manage Users" />
          <SideIcon href="/admin/profile"      icon={<ShieldIcon />} active={false} label="Admin Profile" />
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
            <h1 className="text-5xl font-bold text-slate-800 dark:text-slate-100 tracking-tight leading-tight">Manage Users</h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-2 font-medium">สร้างและจัดการบัญชีผู้ใช้ในระบบ</p>
          </div>
          <Link href="/admin/profile" className="flex items-center gap-4 pl-6 border-l border-slate-200 dark:border-slate-700 group cursor-pointer">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-slate-600 dark:group-hover:text-slate-400 transition-colors leading-none">Admin</p>
              <p className="text-[10px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-tight mt-1">ADMINISTRATOR</p>
            </div>
            <div className="h-11 w-11 rounded-xl bg-slate-800 dark:bg-slate-700 flex items-center justify-center text-white shadow-sm transition-all group-hover:scale-105"><ShieldIcon /></div>
          </Link>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[520px_1fr] gap-8 items-start">
          {/* Form card */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-700 overflow-hidden shadow-sm">
            <div className="px-8 py-6 border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 flex items-center gap-3">
              <div className="h-8 w-1 rounded-full bg-slate-700 dark:bg-slate-400" />
              <div>
                <h2 className="text-base font-bold text-slate-800 dark:text-slate-100">สร้างบัญชีใหม่</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">กรอกข้อมูลเพื่อเพิ่มผู้ใช้ในระบบ</p>
              </div>
            </div>
            <form onSubmit={handleCreateUser} className="p-8 space-y-5">
              {[
                { label: "ชื่อ-นามสกุล", type: "text",     value: name,     setter: setName,     placeholder: "ชื่อ นามสกุล" },
                { label: "Email",        type: "email",    value: email,    setter: setEmail,    placeholder: "example@email.com" },
                { label: "Password",     type: "text",     value: password, setter: setPassword, placeholder: "ตั้งรหัสผ่าน" },
              ].map((f) => (
                <div key={f.label} className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} value={f.value} onChange={(e) => f.setter(e.target.value)} required className={inputCls} />
                </div>
              ))}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Role</label>
                <div className="grid grid-cols-2 gap-2">
                  {[{ val: "STUDENT", label: "นิสิต", sub: "STUDENT" }, { val: "TEACHER", label: "อาจารย์", sub: "TEACHER" }].map((r) => (
                    <button key={r.val} type="button" onClick={() => setRole(r.val)}
                      className={`px-4 py-3 rounded-xl border-2 text-sm font-bold text-left transition-all duration-200 ${role === r.val ? "border-slate-700 dark:border-slate-500 bg-slate-800 dark:bg-slate-700 text-white" : "border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:border-slate-400 dark:hover:border-slate-400"}`}>
                      <span className="block text-sm">{r.label}</span>
                      <span className={`text-[10px] font-bold tracking-widest ${role === r.val ? "text-slate-300" : "text-slate-400 dark:text-slate-500"}`}>{r.sub}</span>
                    </button>
                  ))}
                </div>
              </div>
              {role === "STUDENT" && (
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">อาจารย์ที่ปรึกษา</label>
                  <select value={selectedTeacherId} onChange={(e) => setSelectedTeacherId(e.target.value)} required className={inputCls + " appearance-none"}>
                    <option value="">-- เลือกอาจารย์ที่ปรึกษา --</option>
                    {teachers.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                  {teachers.length === 0 && <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">⚠ ยังไม่มีอาจารย์ในระบบ กรุณาสร้างบัญชีอาจารย์ก่อน</p>}
                </div>
              )}
              <div className="pt-2">
                <button type="submit" disabled={loading}
                  className="w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 bg-slate-800 dark:bg-slate-700 text-white hover:bg-slate-700 dark:hover:bg-slate-600 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 disabled:bg-slate-200 dark:disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed disabled:translate-y-0">
                  {loading ? <><SpinnerIcon /> กำลังสร้าง...</> : <><PlusIcon /> ยืนยันสร้างบัญชี</>}
                </button>
              </div>
            </form>
          </div>

          {/* Guide */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-slate-200 dark:border-slate-700 p-6 shadow-sm">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-7 w-1 rounded-full bg-slate-700 dark:bg-slate-400" />
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">ประเภทบัญชี</h3>
              </div>
              <div className="space-y-3">
                {[
                  { role: "STUDENT", title: "นิสิต",   desc: "ส่งโครงงาน ติดตามสถานะ และรับ feedback จากอาจารย์",    color: "bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800" },
                  { role: "TEACHER", title: "อาจารย์", desc: "ตรวจสอบและอนุมัติโครงงานของนิสิตในที่ปรึกษา",           color: "bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800" },
                ].map((r) => (
                  <div key={r.role} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md border shrink-0 mt-0.5 ${r.color}`}>{r.role}</span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{r.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{r.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
              <p className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-3">ขั้นตอนแนะนำ</p>
              <ul className="space-y-2.5">
                {["สร้างบัญชีอาจารย์ก่อนเสมอ","จากนั้นค่อยสร้างบัญชีนิสิต","เลือก Advisor ให้นิสิตแต่ละคน","แจ้ง email + password ให้ผู้ใช้"].map((step, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-600 text-slate-600 dark:text-slate-300 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
