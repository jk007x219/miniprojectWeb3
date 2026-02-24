"use client"
import { useState } from "react";
import ReviewForm from "./ReviewForm";

type Project = {
  id: string;
  title: string;
  status: "APPROVED" | "REJECTED" | "PENDING";
  fileUrl: string;
  feedback: string | null;
  studentId: string;
  student: { name: string };
  createdAt: string | Date;
};

const STATUS_CFG = {
  APPROVED: { dot: "bg-teal-500",  badge: "bg-teal-50  text-teal-700  border-teal-200" },
  REJECTED: { dot: "bg-red-500",   badge: "bg-red-50   text-red-700   border-red-200" },
  PENDING:  { dot: "bg-amber-400", badge: "bg-amber-50 text-amber-700 border-amber-200" },
};

export default function ProjectAccordionList({ projects }: { projects: Project[] }) {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-2">
      {projects.map((project) => {
        const isOpen = openId === project.id;
        const cfg = STATUS_CFG[project.status] ?? STATUS_CFG.PENDING;

        return (
          <div
            key={project.id}
            className={`bg-white rounded-xl border transition-all duration-200 overflow-hidden
              ${isOpen ? "border-slate-300 shadow-sm" : "border-slate-200 hover:border-slate-300"}`}
          >
            {/* ── ROW (always visible) ── */}
            <button
              onClick={() => setOpenId(isOpen ? null : project.id)}
              className="w-full flex items-center gap-3 px-4 py-3.5 text-left group"
            >
              {/* Status dot */}
              <span className={`w-2 h-2 rounded-full shrink-0 ${cfg.dot}`} />

              {/* Title */}
              <span className="flex-1 text-sm font-medium text-slate-800 truncate group-hover:text-slate-600 transition-colors">
                {project.title}
              </span>

              {/* Student name (desktop only) */}
              <span className="hidden md:block text-xs text-slate-400 shrink-0 mr-2">
                {project.student.name}
              </span>

              {/* Status badge */}
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border shrink-0 ${cfg.badge}`}>
                {project.status}
              </span>

              {/* Chevron */}
              <ChevronIcon open={isOpen} />
            </button>

            {/* ── EXPANDED PANEL ── */}
            {isOpen && (
              <div className="border-t border-slate-100 px-5 py-4 space-y-4 bg-slate-50/50">

                {/* File + meta row */}
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <PersonIcon />
                    <span className="font-medium text-slate-700">{project.student.name}</span>
                    <span className="text-slate-300">·</span>
                    <span className="font-mono text-[11px]">{project.studentId.slice(-8)}</span>
                    <span className="text-slate-300">·</span>
                    <span>{new Date(project.createdAt).toLocaleDateString('th-TH')}</span>
                  </div>
                  <a
                    href={project.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 bg-white border border-slate-200 hover:border-slate-400 hover:bg-slate-50 px-3.5 py-2 rounded-xl transition-all group/link"
                  >
                    <FileIcon />
                    เปิดดูไฟล์งาน
                    <ExternalIcon />
                  </a>
                </div>

                {/* Divider */}
                <div className="h-px bg-slate-200" />

                {/* Review form */}
                <ReviewForm
                  projectId={project.id}
                  currentFeedback={project.feedback || ""}
                  currentStatus={project.status}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

/* ── ICONS ── */
const ChevronIcon = ({ open }: { open: boolean }) => (
  <svg
    width="14" height="14" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
    className={`text-slate-400 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);
const PersonIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
  </svg>
);
const FileIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
  </svg>
);
const ExternalIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="opacity-40">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
    <polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
  </svg>
);
