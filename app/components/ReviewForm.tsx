"use client"
import { useState } from "react";
import { reviewProjectAction } from "../controllers/projectController";

interface ReviewFormProps {
  projectId: string;
  currentFeedback: string;
  currentStatus?: string;
}

export default function ReviewForm({ projectId, currentFeedback, currentStatus }: ReviewFormProps) {
  const [phase, setPhase] = useState<"idle" | "rejecting" | "done_approve" | "done_reject">(
    currentStatus === "APPROVED" ? "done_approve" :
    currentStatus === "REJECTED" ? "done_reject"  : "idle"
  );
  const [feedback, setFeedback] = useState(currentFeedback);
  const [loading, setLoading] = useState(false);

  const handleApprove = async () => {
    setLoading(true);
    const result = await reviewProjectAction(projectId, "APPROVED", "");
    setLoading(false);
    if (result.success) setPhase("done_approve");
    else alert("เกิดข้อผิดพลาด: " + result.error);
  };

  const handleReject = async () => {
    if (!feedback.trim()) { alert("กรุณาระบุเหตุผลก่อนส่งกลับ"); return; }
    setLoading(true);
    const result = await reviewProjectAction(projectId, "REJECTED", feedback);
    setLoading(false);
    if (result.success) setPhase("done_reject");
    else alert("เกิดข้อผิดพลาด: " + result.error);
  };

  /* ── DONE states ── */
  if (phase === "done_approve") {
    return (
      <div className="flex items-center gap-2 py-1">
        <span className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center text-white">
          <CheckIcon />
        </span>
        <span className="text-sm font-semibold text-teal-700">อนุมัติแล้ว</span>
      </div>
    );
  }
  if (phase === "done_reject") {
    return (
      <div className="space-y-1.5">
        <div className="flex items-center gap-2">
          <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white">
            <ReturnIcon />
          </span>
          <span className="text-sm font-semibold text-red-700">ส่งกลับแก้ไขแล้ว</span>
        </div>
        {feedback && (
          <p className="text-xs text-slate-500 pl-7 leading-relaxed line-clamp-2">{feedback}</p>
        )}
      </div>
    );
  }

  /* ── REJECTING: show textarea + confirm ── */
  if (phase === "rejecting") {
    return (
      <div className="space-y-3">
        <textarea
          autoFocus
          rows={3}
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
          placeholder="ระบุเหตุผลหรือสิ่งที่ต้องแก้ไข..."
          disabled={loading}
          className="w-full px-3 py-2.5 border-2 border-red-200 rounded-xl text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-red-400 focus:ring-2 focus:ring-red-50 bg-white resize-none transition-all"
        />
        <div className="flex items-center gap-2">
          <button
            onClick={handleReject}
            disabled={loading || !feedback.trim()}
            className="flex-1 py-2 rounded-xl text-xs font-bold bg-red-500 text-white hover:bg-red-600 hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:translate-y-0 flex items-center justify-center gap-1.5"
          >
            {loading ? <SpinnerIcon /> : <ReturnIcon />}
            ยืนยันส่งกลับ
          </button>
          <button
            onClick={() => setPhase("idle")}
            disabled={loading}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 active:scale-95 transition-all"
          >
            ยกเลิก
          </button>
        </div>
      </div>
    );
  }

  /* ── IDLE: show 2 action buttons ── */
  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleApprove}
        disabled={loading}
        className="flex-1 py-2 rounded-xl text-xs font-bold bg-teal-600 text-white hover:bg-teal-700 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-1.5 disabled:opacity-40"
      >
        {loading ? <SpinnerIcon /> : <CheckIcon />}
        อนุมัติ
      </button>
      <button
        onClick={() => setPhase("rejecting")}
        disabled={loading}
        className="flex-1 py-2 rounded-xl text-xs font-bold bg-white text-red-600 border border-red-200 hover:bg-red-50 hover:border-red-300 hover:-translate-y-0.5 active:scale-95 transition-all flex items-center justify-center gap-1.5"
      >
        <ReturnIcon />
        ส่งกลับแก้ไข
      </button>
    </div>
  );
}

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const ReturnIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 14 4 9 9 4"/><path d="M20 20v-7a4 4 0 0 0-4-4H4"/>
  </svg>
);
const SpinnerIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="animate-spin">
    <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
  </svg>
);
