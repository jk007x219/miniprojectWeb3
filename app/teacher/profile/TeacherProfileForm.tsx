"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateUserProfile } from "../../controllers/authController";

interface UpdateResult {
  success: boolean;
  error?: string;
  user?: any;
}

function Toast({ message, type, visible, onClose }: any) {
  if (!visible) return null;

  const config: any = {
    success: { icon: "✓", gradient: "from-teal-500 to-teal-600", border: "border-teal-200", text: "text-teal-900", bg: "bg-teal-50", label: "อัปเดตสำเร็จ" },
    error:   { icon: "✕", gradient: "from-red-500 to-red-600",   border: "border-red-200",  text: "text-red-900",  bg: "bg-red-50",  label: "เกิดข้อผิดพลาด" },
    loading: { icon: "↻", gradient: "from-blue-500 to-blue-600", border: "border-blue-200", text: "text-blue-900", bg: "bg-blue-50", label: "กำลังประมวลผล..." },
    logout:  { icon: "👋", gradient: "from-amber-500 to-orange-600", border: "border-amber-200", text: "text-amber-900", bg: "bg-amber-50", label: "ออกจากระบบแล้ว" },
  };
  const c = config[type] || config.success;

  return (
    <div className="fixed top-6 right-6 z-[200] animate-in slide-in-from-top-4 duration-300">
      <div className={`flex items-center gap-4 px-6 py-4 rounded-xl shadow-lg border ${c.border} bg-white`}>
        <div className={`flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br ${c.gradient} text-white text-sm font-bold ${type === "loading" ? "animate-spin" : ""}`}>
          {c.icon}
        </div>
        <div className="flex flex-col gap-1">
          <p className={`text-sm font-bold ${c.text}`}>{message}</p>
          <span className={`text-xs ${c.bg} px-2 py-0.5 rounded w-fit`}>{c.label}</span>
        </div>
        {type !== "loading" && (
          <button onClick={onClose} className="ml-2 text-slate-400 hover:text-slate-600 transition-colors text-xs">✕</button>
        )}
      </div>
    </div>
  );
}

export default function TeacherProfileForm({ user }: { user: any }) {
  const [name, setName] = useState(user.name || "");
  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: any; visible: boolean }>({
    message: "", type: "success", visible: false,
  });
  const router = useRouter();

  const showToast = (message: string, type: any) => {
    setToast({ message, type, visible: true });
    if (type !== "loading") {
      setTimeout(() => setToast({ message: "", type: "success", visible: false }), 3000);
    }
  };

  const handleUpdate = async () => {
    if (!name.trim()) { showToast("กรุณากรอกชื่อของคุณ", "error"); return; }
    setLoading(true);
    showToast("กำลังบันทึกข้อมูล...", "loading");
    try {
      const result: UpdateResult = await updateUserProfile(user.id, name, newPassword || undefined);
      if (result.success && result.user) {
        showToast("อัปเดตโปรไฟล์สำเร็จ! 🎉", "success");
        document.cookie = `user_session=${encodeURIComponent(JSON.stringify(result.user))}; path=/; max-age=604800`;
        setNewPassword("");
        setTimeout(() => router.refresh(), 1500);
      } else {
        showToast(result.error || "เกิดข้อผิดพลาดในการอัปเดต", "error");
      }
    } catch (err: any) {
      showToast(err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
      showToast("ออกจากระบบแล้ว! กำลังเปลี่ยนเส้นทาง...", "logout");
      document.cookie = "user_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
      localStorage.clear();
      setTimeout(() => { window.location.href = "/login"; }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      <Toast {...toast} onClose={() => setToast({ ...toast, visible: false })} />

      {/* Name */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Full Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          disabled={loading}
          className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm outline-none focus:border-slate-600 focus:ring-2 focus:ring-slate-100 transition-all bg-slate-50 focus:bg-white disabled:opacity-50"
        />
        <p className="text-xs text-slate-400">This is how your name appears in the system</p>
      </div>

      {/* Password */}
      <div className="space-y-1.5">
        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">New Password</label>
        <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Leave blank to keep current password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            disabled={loading}
            className="w-full px-4 py-3 pr-12 border-2 border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm outline-none focus:border-slate-600 focus:ring-2 focus:ring-slate-100 transition-all bg-slate-50 focus:bg-white disabled:opacity-50"
          />
          <button
            type="button"
            onClick={() => setShowPassword(v => !v)}
            tabIndex={-1}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
          >
            {showPassword ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
        <p className="text-xs text-slate-400">At least 8 characters for security</p>
      </div>

      {/* Actions */}
      <div className="pt-4 space-y-3 border-t border-slate-200">
        <button
          onClick={handleUpdate}
          disabled={loading || !name.trim()}
          className="w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 bg-slate-800 text-white hover:bg-slate-700 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 active:translate-y-0 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none"
        >
          {loading ? <><SpinnerIcon /> บันทึก...</> : <><SaveIcon /> บันทึกข้อมูล</>}
        </button>
        <button
          onClick={handleLogout}
          type="button"
          className="w-full py-3 rounded-xl text-sm font-bold transition-all duration-200 bg-white text-red-600 border-2 border-red-200 hover:bg-red-50 hover:border-red-300 active:scale-95"
        >
          ออกจากระบบ
        </button>
      </div>

      {/* Warning box */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-4">
        <p className="text-xs font-bold text-amber-900 mb-2">⚠️ Important Note</p>
        <ul className="text-xs text-slate-700 space-y-1">
          <li>✓ ข้อมูลของคุณได้รับการป้องกันอย่างปลอดภัย</li>
          <li>✓ เปลี่ยนรหัสผ่านเป็นประจำเพื่อความปลอดภัย</li>
          <li>✓ ตรวจสอบข้อมูลก่อนบันทึก</li>
        </ul>
      </div>
    </div>
  );
}

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>
  </svg>
);
const EyeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/>
  </svg>
);
const SaveIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const SpinnerIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);
