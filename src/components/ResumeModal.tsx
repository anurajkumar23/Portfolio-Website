"use client";

import React, { useEffect } from "react";
import { FiDownload, FiExternalLink, FiFileText, FiX } from "react-icons/fi";
import { PROFILE } from "@/data/portfolioData";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0B0B12]/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <div
        className="relative w-full max-w-4xl h-[88vh] flex flex-col rounded-3xl bg-white border border-slate-900/15 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-slate-900/10 bg-[#FAF9F6]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
              <FiFileText className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h3
                id="resume-modal-title"
                className="font-display font-bold text-sm sm:text-base text-[#0B0B12] truncate"
              >
                Anuraj Kumar — Resume (2026)
              </h3>
              <p className="text-[11px] text-slate-500 truncate">
                Anuraj_Kumar_Resume_2026_Final.pdf · Google Drive Preview
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={PROFILE.resumeDownloadUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0B0B12] text-white text-xs font-semibold hover:bg-violet-700 transition-colors"
            >
              <FiDownload className="w-3.5 h-3.5" />
              Download PDF
            </a>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-900/15 text-slate-700 text-xs font-semibold hover:border-violet-300 hover:text-violet-700 transition-colors"
            >
              Open in Drive
              <FiExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 bg-slate-100">
          <iframe
            src={PROFILE.resumePreviewUrl}
            title="Anuraj Kumar Resume Preview"
            className="w-full h-full border-0"
            allow="autoplay"
          />
        </div>
      </div>
    </div>
  );
}
