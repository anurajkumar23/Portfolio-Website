"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiGithub, FiVideo, FiX } from "react-icons/fi";
import type { ProjectItem } from "@/data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (topic: string) => void;
}

export default function ProjectModal({
  project,
  onClose,
  onInquire,
}: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0B12]/70 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-slate-900/10 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close case study"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center justify-center transition-colors"
        >
          <FiX className="w-4 h-4" />
        </button>

        <div className="space-y-5">
          <div className="space-y-2 pr-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-violet-50 text-violet-700 font-mono text-[11px] font-semibold">
                {project.organization}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {project.period}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold text-[#0B0B12]"
            >
              {project.title}
            </h3>
            <p className="text-sm font-medium text-violet-700">
              {project.subtitle}
            </p>
          </div>

          {project.image && (
            <div className="relative h-60 w-full rounded-2xl overflow-hidden border border-slate-900/10 bg-slate-100">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover object-top"
              />
            </div>
          )}

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {project.summary}
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FAF9F6] border border-slate-900/10 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                The Challenge
              </p>
              <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl bg-violet-50/70 border border-violet-200/70 p-4">
              <p className="font-mono text-[11px] uppercase tracking-wider text-violet-700 font-semibold">
                Solution &amp; Impact
              </p>
              <p className="text-sm text-slate-800 mt-2 leading-relaxed">
                {project.impact}
              </p>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500 font-semibold mb-2">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-lg bg-slate-100 text-slate-800 text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-900/10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#0B0B12] text-white text-xs sm:text-sm font-semibold hover:bg-violet-700 transition-colors"
                >
                  Visit Live
                  <FiArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-slate-900/15 text-slate-800 text-xs sm:text-sm font-semibold hover:border-violet-300 transition-colors"
                >
                  <FiGithub className="w-4 h-4" />
                  Source Code
                </a>
              )}
              {project.videoUrl && (
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-slate-900/15 text-slate-800 text-xs sm:text-sm font-semibold hover:border-violet-300 transition-colors"
                >
                  <FiVideo className="w-4 h-4" />
                  Watch Demo
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onInquire(`Similar build to ${project.title}`);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-violet-50 text-violet-700 text-xs sm:text-sm font-semibold hover:bg-violet-100 transition-colors"
            >
              Build something similar →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
