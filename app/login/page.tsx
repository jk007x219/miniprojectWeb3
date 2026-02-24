"use client"
import { useState } from "react";
import { loginAction } from "../controllers/authController";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result = await loginAction(email, password);

    if (result.success) {
      localStorage.setItem("user", JSON.stringify(result.user));
      router.refresh();

      if (result.role === "ADMIN") {
        router.push("/admin/manage-users");
      } else if (result.role === "TEACHER") {
        router.push("/teacher");
      } else if (result.role === "STUDENT") {
        router.push("/student");
      }
    } else {
      alert(result.error || "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased flex selection:bg-blue-100 selection:text-slate-900">
      
      {/* ─── LEFT PANEL ─── */}
      <div className="hidden lg:flex flex-col justify-between w-[420px] shrink-0 bg-slate-800 px-12 py-16 relative overflow-hidden">
        {/* subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 39px,#fff 39px,#fff 40px),repeating-linear-gradient(90deg,transparent,transparent 39px,#fff 39px,#fff 40px)",
          }}
        />

        {/* Logo */}
        <div className="relative flex items-center gap-3">
          <div className="h-10 w-10 bg-white rounded-xl flex items-center justify-center shadow-md">
            <span className="text-slate-800 font-bold text-lg">P</span>
          </div>
          <span className="text-white font-bold text-lg tracking-tight">ProjectHub</span>
        </div>

        {/* Center copy */}
        <div className="relative space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Welcome back</p>
            <h2 className="text-4xl font-bold text-white leading-snug">
              Manage your<br />projects with ease.
            </h2>
          </div>

          {/* Feature pills */}
          <div className="flex flex-col gap-3 pt-2">
            {[
              { icon: "📁", text: "Track all submissions" },
              { icon: "✅", text: "Get real-time feedback" },
              { icon: "📊", text: "Monitor approval status" },
            ].map((f) => (
              <div key={f.text} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3 backdrop-blur-sm">
                <span className="text-base">{f.icon}</span>
                <span className="text-sm font-medium text-slate-200">{f.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom tagline */}
        <p className="relative text-xs text-slate-500 font-medium">
          © {new Date().getFullYear()} ProjectHub · All rights reserved
        </p>
      </div>

      {/* ─── RIGHT PANEL ─── */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 bg-white">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-10 lg:hidden">
            <div className="h-9 w-9 bg-slate-800 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold">P</span>
            </div>
            <span className="text-slate-800 font-bold text-lg tracking-tight">ProjectHub</span>
          </div>

          {/* Heading */}
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-1 w-1 rounded-full bg-slate-700" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Sign in</span>
            </div>
            <h1 className="text-4xl font-bold text-slate-800 tracking-tight leading-tight">
              Welcome back
            </h1>
            <p className="text-sm text-slate-500 mt-2">Enter your credentials to access your workspace</p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Email address
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <MailIcon />
                </span>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full pl-11 pr-4 py-3 border-2 border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm outline-none focus:border-slate-700 focus:ring-2 focus:ring-slate-100 transition-all duration-200 bg-slate-50 focus:bg-white disabled:opacity-50"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase tracking-wider block">
                Password
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <LockIcon />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-11 pr-12 py-3 border-2 border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 text-sm outline-none focus:border-slate-700 focus:ring-2 focus:ring-slate-100 transition-all duration-200 bg-slate-50 focus:bg-white disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 mt-2 rounded-xl text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 bg-slate-800 text-white hover:bg-slate-700 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 active:translate-y-0 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed disabled:translate-y-0 disabled:shadow-none"
            >
              {loading ? (
                <>
                  <SpinnerIcon />
                  กำลังตรวจสอบ...
                </>
              ) : (
                <>
                  เข้าสู่ระบบ
                  <ArrowIcon />
                </>
              )}
            </button>
          </form>

          {/* Divider / footer note */}
          <div className="mt-10 pt-6 border-t border-slate-200">
            <p className="text-xs text-slate-400 text-center">
              ติดปัญหาการเข้าสู่ระบบ?{" "}
              <span className="text-slate-600 font-semibold cursor-pointer hover:underline">
                ติดต่อผู้ดูแลระบบ
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── ICONS ─── */
const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" />
  </svg>
);

const EyeOffIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" y1="2" x2="22" y2="22" />
  </svg>
);

const ArrowIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
);

const SpinnerIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);
  