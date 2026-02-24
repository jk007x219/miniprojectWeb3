"use client"
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-blue-100 selection:text-slate-900 antialiased overflow-x-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-blue-100/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-slate-100/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-slate-50/30 blur-3xl" />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex justify-between items-center px-8 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white font-bold shadow-md">
            P
          </div>
          <span className="text-2xl font-bold text-slate-900 tracking-tight">Project Hub</span>
        </div>
        
        <Link 
          href="/login" 
          className="px-6 py-2.5 rounded-lg font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-all duration-200 border border-transparent hover:border-slate-200"
        >
          เข้าสู่ระบบ
        </Link>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-20 md:py-32">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-xs font-bold tracking-widest text-slate-600 uppercase bg-slate-100/60 border border-slate-200 rounded-full">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
          Academic Project Management
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight tracking-tight max-w-6xl text-slate-900">
          จัดการโปรเจกต์จบ <br />
          <span className="bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 bg-clip-text text-transparent">
            ให้เป็นเรื่องง่าย
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg md:text-xl text-slate-600 mb-12 max-w-3xl leading-relaxed">
          ระบบจัดการโปรเจกต์ที่ออกแบบมาเพื่อนิสิต ส่งงาน ติดตามสถานะ และรับฟีดแบ็กจากอาจารย์
          <br />
          ในที่เดียว ด้วยอินเตอร์เฟซที่สะอาด ใช้งานง่าย และเป็นมาตรฐาน
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <Link 
            href="/login" 
            className="group px-8 py-3.5 rounded-lg font-semibold text-white bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 shadow-lg hover:shadow-xl active:scale-95 transition-all duration-200 flex items-center gap-2"
          >
            เริ่มต้นใช้งานตอนนี้
            <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
          </Link>

          <Link 
            href="#features" 
            className="px-8 py-3.5 rounded-lg font-semibold text-slate-700 border-2 border-slate-300 hover:border-slate-400 hover:bg-slate-50 transition-all duration-200"
          >
            ดูเพิ่มเติม
          </Link>
        </div>

        {/* Dashboard Preview with Glassmorphism */}
        <div className="w-full max-w-5xl mb-12 group">
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-200/20 to-slate-300/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Card */}
            <div className="relative bg-white border-2 border-slate-200 rounded-3xl shadow-xl overflow-hidden group-hover:shadow-2xl transition-all duration-300 group-hover:border-slate-300">
              {/* Browser Header */}
              <div className="bg-gradient-to-b from-slate-50 to-white px-6 py-4 border-b border-slate-200 flex items-center gap-3">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <div className="ml-4 flex-1 h-3 bg-slate-200 rounded-full max-w-xs" />
              </div>

              {/* Content Area */}
              <div className="bg-white h-96 flex flex-col items-center justify-center relative overflow-hidden">
                {/* Decorative grid */}
                <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
                  <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(1px solid #e2e8f0), linear-gradient(90deg, 1px solid #e2e8f0)',
                    backgroundSize: '40px 40px'
                  }} />
                </div>

                {/* Preview Content */}
                <div className="relative z-10 text-center">
                  <div className="inline-block p-4 rounded-2xl bg-slate-100 mb-6">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-700">
                      <rect x="3" y="3" width="7" height="7" rx="1"/>
                      <rect x="14" y="3" width="7" height="7" rx="1"/>
                      <rect x="14" y="14" width="7" height="7" rx="1"/>
                      <rect x="3" y="14" width="7" height="7" rx="1"/>
                    </svg>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    Project Dashboard
                  </h3>
                  <p className="text-slate-500 max-w-sm">
                    ติดตามและจัดการโครงงานของคุณในแดชบอร์ดที่ออกแบบมาเพื่อคุณ
                  </p>

                  {/* Feature dots */}
                  <div className="flex gap-2 justify-center mt-6">
                    <div className="w-2 h-2 rounded-full bg-teal-500" />
                    <div className="w-2 h-2 rounded-full bg-slate-300" />
                    <div className="w-2 h-2 rounded-full bg-slate-300" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {/* Feature 1 */}
          <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 bg-white">
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4 group-hover:bg-slate-200 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-700">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">ส่งงานง่าย</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              อัพโหลดไฟล์ของคุณด้วยอินเตอร์เฟซที่เรียบง่ายและเข้าใจได้ง่าย
            </p>
          </div>

          {/* Feature 2 */}
          <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 bg-white">
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4 group-hover:bg-slate-200 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-700">
                <path d="M9 12l2 2 4-4m7 0a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">ติดตามสถานะ</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              ดูสถานะการส่งงานของคุณ ว่าอนุมัติแล้ว รอทำ หรือต้องแก้ไข
            </p>
          </div>

          {/* Feature 3 */}
          <div className="group p-8 rounded-2xl border-2 border-slate-200 hover:border-slate-300 hover:shadow-lg transition-all duration-300 bg-white">
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mb-4 group-hover:bg-slate-200 transition-colors">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-slate-700">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-2">รับฟีดแบ็ก</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              รับความเห็นและข้อแนะนำจากอาจารย์สำหรับการปรับปรุงต่อไป
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="w-full max-w-2xl bg-gradient-to-r from-slate-50 to-white border-2 border-slate-200 rounded-2xl p-12 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            พร้อมที่จะเริ่มต้น?
          </h2>
          <p className="text-slate-600 mb-8">
            ลงทะเบียนหรือเข้าสู่ระบบวันนี้และเริ่มจัดการโปรเจกต์ของคุณอย่างมีประสิทธิภาพ
          </p>
          <Link 
            href="/login" 
            className="inline-block px-8 py-3.5 rounded-lg font-semibold text-white bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-800 hover:to-slate-900 shadow-lg hover:shadow-xl active:scale-95 transition-all duration-200"
          >
            เข้าสู่ระบบทันที
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 max-w-7xl mx-auto px-8 py-12 mt-24">
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
          <div>© 2026 Project Hub. All rights reserved.</div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-slate-700 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-700 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-700 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
