"use client"
import { useState } from "react";
import { supabase } from "../lib/supabase";
import { submitProjectAction, updateProjectFileAction } from "../controllers/projectController";
import { useRouter } from "next/navigation";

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
            {type === 'success' && 'ส่งสำเร็จแล้ว'}
            {type === 'error' && 'เกิดข้อผิดพลาด'}
            {type === 'loading' && 'กำลังประมวลผล...'}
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

      {/* Auto-close timer for success/error */}
      {type !== 'loading' && (
        <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-200 rounded-full overflow-hidden mt-2">
          <div
            className="h-full bg-gradient-to-r from-teal-500 to-teal-600 animate-pulse"
            style={{
              animation: "slideOut 3s linear forwards",
            }}
          />
        </div>
      )}

      <style>{`
        @keyframes slideOut {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
}

interface UploadResult {
  success: boolean;
  error?: string;
}

export default function ProjectUploadSection({ userId, projectId, isEdit = false }: any) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'loading';
    visible: boolean;
  }>({ message: "", type: "success", visible: false });
  const router = useRouter();

  const showToast = (message: string, type: 'success' | 'error' | 'loading') => {
    setToast({ message, type, visible: true });
    if (type !== 'loading') {
      setTimeout(() => {
        setToast({ message: "", type: "success", visible: false });
      }, 3000);
    }
  };

  const handleUpload = async () => {
    if (!file || (!title && !isEdit)) {
      showToast("กรุณากรอกข้อมูลให้ครบถ้วน", "error");
      return;
    }

    setLoading(true);
    showToast("กำลังอัพโหลดไฟล์...", "loading");

    try {
      // Validate file size (max 50MB)
      const maxSize = 50 * 1024 * 1024;
      if (file.size > maxSize) {
        throw new Error("ไฟล์ขนาดใหญ่เกิน 50MB");
      }

      const fileName = `${Date.now()}_${file.name}`;
      const { data, error } = await supabase.storage.from('projects').upload(fileName, file);
      
      if (error) throw error;

      const { data: urlData } = supabase.storage.from('projects').getPublicUrl(data.path);
      const fileUrl = urlData.publicUrl;

      const result: UploadResult = isEdit 
        ? await updateProjectFileAction(projectId, fileUrl)
        : await submitProjectAction(userId, title, fileUrl);

      if (result.success) {
        showToast("ส่งโครงงานสำเร็จแล้ว! 🎉", "success");
        
        // Reset form
        setFile(null);
        setTitle("");
        
        // Wait a bit then refresh
        setTimeout(() => {
          router.refresh();
          router.push('/student');
        }, 1500);
      } else {
        const errorMsg = result.error || "เกิดข้อผิดพลาดในการส่งโครงงาน";
        throw new Error(errorMsg);
      }
    } catch (err: any) {
      const errorMessage = err.message || "เกิดข้อผิดพลาด กรุณาลองใหม่";
      showToast(errorMessage, "error");
    } finally {
      setLoading(false);
    }
  };

  if (isEdit) {
    return (
      <div className="space-y-3">
        <Toast {...toast} onClose={() => setToast({ ...toast, visible: false })} />
        
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 bg-slate-50 hover:border-teal-500 hover:bg-teal-50 transition-all">
          <label className="flex flex-col items-center gap-2 cursor-pointer">
            <div className="text-3xl">📁</div>
            <span className="text-sm font-semibold text-slate-700">
              {file ? file.name : "เลือกไฟล์ใหม่"}
            </span>
            <span className="text-xs text-slate-500">หรือลากไฟล์มาวาง</span>
            <input 
              type="file" 
              className="hidden" 
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
          </label>
        </div>

        <button 
          onClick={handleUpload} 
          disabled={loading || !file}
          className={`w-full py-3 rounded-lg text-sm font-bold transition-all duration-200 ${
            loading || !file
              ? "bg-slate-200 text-slate-500 cursor-not-allowed"
              : "bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:shadow-lg active:scale-95"
          }`}
        >
          {loading ? "⟳ กำลังส่ง..." : "ส่งไฟล์แก้ไข"}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Toast {...toast} onClose={() => setToast({ ...toast, visible: false })} />

      {/* Title Input */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-800">
          📝 หัวข้อโครงงาน
        </label>
        <input 
          type="text" 
          placeholder="ระบุชื่อโครงงาน" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          disabled={loading}
          className="w-full px-4 py-3 border-2 border-slate-300 rounded-lg outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-200 transition-all disabled:bg-slate-50"
        />
        <p className="text-xs text-slate-500">ชื่อต้องมีความหมายและชัดเจน</p>
      </div>

      {/* File Upload Area */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-slate-800">
          📤 เลือกไฟล์
        </label>
        <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 bg-slate-50 hover:border-teal-500 hover:bg-teal-50/30 transition-all cursor-pointer group">
          <label className="flex flex-col items-center gap-3 cursor-pointer">
            <div className="text-4xl group-hover:scale-110 transition-transform">
              {file ? "✓" : "📁"}
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-slate-800">
                {file ? file.name : "เลือกไฟล์ของคุณ"}
              </p>
              <p className="text-xs text-slate-500 mt-1">
                {file 
                  ? `ขนาด: ${(file.size / 1024 / 1024).toFixed(2)} MB`
                  : "ลากไฟล์มาวาง หรือคลิกเพื่อเลือก"
                }
              </p>
            </div>
            <input 
              type="file" 
              className="hidden" 
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              disabled={loading}
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip,.rar"
            />
          </label>
        </div>
        <p className="text-xs text-slate-500">
          ✓ รองรับ: PDF, IMAGE
        </p>
      </div>

      {/* Submit Button */}
      <button 
        onClick={handleUpload} 
        disabled={loading || !file || !title}
        className={`w-full py-3 rounded-lg text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
          loading || !file || !title
            ? "bg-slate-200 text-slate-500 cursor-not-allowed"
            : "bg-gradient-to-r from-teal-600 to-teal-700 text-white hover:shadow-lg hover:-translate-y-0.5 active:scale-95 active:translate-y-0"
        }`}
      >
        {loading ? (
          <>
            <span className="inline-block animate-spin">⟳</span>
            กำลังส่ง...
          </>
        ) : (
          <>
            🚀 ส่งโครงงาน
          </>
        )}
      </button>

      {/* Info Box */}
      <div className="bg-gradient-to-r from-blue-50 to-teal-50 border border-blue-200 rounded-lg p-4 space-y-2">
        <p className="text-xs font-bold text-blue-900 flex items-center gap-2">
          💡 เคล็ดลับสำหรับการส่ง
        </p>
        <ul className="text-xs text-slate-700 space-y-1 list-none">
          <li>✓ ตั้งชื่อไฟล์ให้ชัดเจนและมีความหมาย</li>
          <li>✓ ตรวจสอบไฟล์ก่อนส่ง</li>
          <li>✓ ไฟล์จะถูกตรวจสอบและประเมิน</li>
        </ul>
      </div>
    </div>
  );
}
