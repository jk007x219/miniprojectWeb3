"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";
import { updateUserProfile } from "../../controllers/authController";

interface UpdateResult {
  success: boolean;
  error?: string;
  user?: any;
}

// Toast Component
function Toast({ message, type, visible, onClose }: any) {
  if (!visible) return null;

  const typeConfig: any = {
    success: {
      icon: "✓",
      bgColor: "from-teal-500 to-teal-600",
      borderColor: "border-teal-200",
      textColor: "text-teal-900",
      lightBg: "bg-teal-50",
    },
    error: {
      icon: "✕",
      bgColor: "from-red-500 to-red-600",
      borderColor: "border-red-200",
      textColor: "text-red-900",
      lightBg: "bg-red-50",
    },
    loading: {
      icon: "⟳",
      bgColor: "from-blue-500 to-blue-600",
      borderColor: "border-blue-200",
      textColor: "text-blue-900",
      lightBg: "bg-blue-50",
    },
    logout: {
      icon: "👋",
      bgColor: "from-amber-500 to-orange-600",
      borderColor: "border-amber-200",
      textColor: "text-amber-900",
      lightBg: "bg-amber-50",
    },
  };

  const config = typeConfig[type] || typeConfig.success;

  return (
    <div className="fixed top-6 right-6 z-[200] animate-in slide-in-from-top-4 duration-300">
      <div className={`flex items-center gap-4 px-6 py-4 rounded-lg shadow-lg border ${config.borderColor} bg-white backdrop-blur-md`}>
        <div className={`flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br ${config.bgColor} text-white text-lg font-bold ${type === 'loading' ? 'animate-spin' : ''}`}>
          {config.icon}
        </div>
        <div className="flex flex-col gap-1">
          <p className={`text-sm font-bold ${config.textColor}`}>{message}</p>
          <div className={`text-xs ${config.lightBg} px-2 py-0.5 rounded inline-block w-fit`}>
            {type === 'success' && 'อัปเดตสำเร็จ'}
            {type === 'error' && 'เกิดข้อผิดพลาด'}
            {type === 'loading' && 'กำลังประมวลผล...'}
            {type === 'logout' && 'ออกจากระบบแล้ว'}
          </div>
        </div>
        {type !== 'loading' && (
          <button
            onClick={onClose}
            className="ml-2 text-slate-400 hover:text-slate-600 transition-colors"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

export default function ProfileForm({ user }: { user: any }) {
  const [name, setName] = useState(user.name || "");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'loading' | 'logout';
    visible: boolean;
  }>({ message: "", type: "success", visible: false });
  const router = useRouter();

  const showToast = (message: string, type: 'success' | 'error' | 'loading' | 'logout') => {
    setToast({ message, type, visible: true });
    if (type !== 'loading') {
      setTimeout(() => {
        setToast({ message: "", type: "success", visible: false });
      }, 3000);
    }
  };

  const handleUpdate = async () => {
    if (!name.trim()) {
      showToast("กรุณากรอกชื่อของคุณ", "error");
      return;
    }

    setLoading(true);
    showToast("กำลังบันทึกข้อมูล...", "loading");

    try {
      const result: UpdateResult = await updateUserProfile(
        user.id,
        name,
        newPassword || undefined
      );

      if (result.success && result.user) {
        showToast("อัปเดตโปรไฟล์สำเร็จ! 🎉", "success");

        // อัปเดต Cookie
        document.cookie = `user_session=${encodeURIComponent(
          JSON.stringify(result.user)
        )}; path=/; max-age=604800`;

        setNewPassword("");
        setTimeout(() => {
          router.refresh();
        }, 1500);
      } else {
        const errorMsg = result.error || "เกิดข้อผิดพลาดในการอัปเดต";
        showToast(errorMsg, "error");
      }
    } catch (err: any) {
      const errorMessage = err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่";
      showToast(errorMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (confirm("คุณต้องการออกจากระบบใช่หรือไม่?")) {
      // Show logout toast
      showToast("ออกจากระบบแล้ว! กำลังเปลี่ยนเส้นทาง...", "logout");
      
      // Clear session
      document.cookie =
        "user_session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
      localStorage.clear();
      
      // Wait for toast animation then redirect
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);
    }
  };

  return (
    <div className="space-y-6">
      <Toast {...toast} onClose={() => setToast({ ...toast, visible: false })} />

      {/* Name Field */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-800">
          👤 Full Name
        </label>
        <input
          type="text"
          className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-200 transition-all disabled:bg-slate-50 text-slate-900"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          disabled={loading}
        />
        <p className="text-xs text-slate-500">This is how your name appears in the system</p>
      </div>

      {/* Password Field */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-800">
          🔐 New Password
        </label>
        <input
          type="password"
          placeholder="Leave blank to keep current password"
          className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg outline-none focus:border-slate-500 focus:ring-1 focus:ring-slate-200 transition-all disabled:bg-slate-50 text-slate-900"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          disabled={loading}
        />
        <p className="text-xs text-slate-500">At least 8 characters for security</p>
      </div>

      {/* Buttons */}
      <div className="pt-4 space-y-3 border-t border-slate-200">
        {/* Save Button */}
        <button
          onClick={handleUpdate}
          disabled={loading || !name.trim()}
          className={`w-full py-3 rounded-lg text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            loading || !name.trim()
              ? "bg-slate-200 text-slate-500 cursor-not-allowed"
              : "bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:shadow-lg hover:-translate-y-0.5 active:scale-95 active:translate-y-0"
          }`}
        >
          {loading ? (
            <>
              <span className="inline-block animate-spin">⟳</span>
              บันทึก...
            </>
          ) : (
            <>
              ✓ บันทึกข้อมูล
            </>
          )}
        </button>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          type="button"
          className="w-full py-3 rounded-lg text-sm font-bold transition-all duration-200 bg-white text-red-600 border-2 border-red-300 hover:bg-red-50 active:scale-95"
        >
          📤 ออกจากระบบ
        </button>
      </div>

      {/* Info Box */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-lg p-4 mt-6">
        <p className="text-xs font-bold text-amber-900 flex items-center gap-2 mb-2">
          ⚠️ Important Note
        </p>
        <ul className="text-xs text-slate-700 space-y-1">
          <li>✓ ข้อมูลของคุณได้รับการป้องกันอย่างปลอดภัย</li>
          <li>✓ เปลี่ยนรหัสผ่านเป็นประจำเพื่อความปลอดภัย</li>
          <li>✓ ตรวจสอบข้อมูลก่อนบันทึก</li>
        </ul>
      </div>
    </div>
  );
}
