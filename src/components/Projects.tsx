"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { FiArrowUpRight, FiGithub, FiLayers, FiVideo } from "react-icons/fi";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
  type ProjectMockup,
} from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Observation Labs & AI",
  "Full-Stack & SaaS",
  "Client & Community",
];

const ACCENT_MAP: Record<
  ProjectMockup["accent"],
  { pill: string; dot: string; badge: string }
> = {
  violet: {
    pill: "bg-violet-500/20 text-violet-200 border-violet-400/30",
    dot: "bg-violet-400",
    badge: "bg-emerald-500/20 text-emerald-300",
  },
  indigo: {
    pill: "bg-indigo-500/20 text-indigo-200 border-indigo-400/30",
    dot: "bg-indigo-400",
    badge: "bg-violet-500/20 text-violet-200",
  },
  emerald: {
    pill: "bg-emerald-500/20 text-emerald-200 border-emerald-400/30",
    dot: "bg-emerald-400",
    badge: "bg-emerald-500/20 text-emerald-300",
  },
  amber: {
    pill: "bg-amber-500/20 text-amber-200 border-amber-400/30",
    dot: "bg-amber-400",
    badge: "bg-amber-500/20 text-amber-200",
  },
  rose: {
    pill: "bg-rose-500/20 text-rose-200 border-rose-400/30",
    dot: "bg-rose-400",
    badge: "bg-rose-500/20 text-rose-200",
  },
};

function ProductMockupPreview({ mockup }: { mockup: ProjectMockup }) {
  const colors = ACCENT_MAP[mockup.accent] || ACCENT_MAP.violet;

  if (mockup.variant === "analytics") {
    const bars = mockup.bars || [45, 62, 70, 82, 90, 95];
    return (
      <div className="h-52 w-full bg-gradient-to-br from-[#121629] via-[#0D101E] to-[#08090F] p-4 flex flex-col justify-between text-white select-none">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-300 truncate">
            <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            {mockup.eyebrow}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${colors.pill} shrink-0`}
          >
            {mockup.metricValue}
          </span>
        </div>

        <div className="my-auto pt-2 flex items-end gap-2 h-16 px-1">
          {bars.map((height, idx) => (
            <div key={idx} className="flex-1 flex flex-col justify-end h-full">
              <div
                className="w-full rounded-t-md bg-gradient-to-t from-violet-600/80 to-violet-300/90"
                style={{ height: `${height}%` }}
              />
            </div>
          ))}
        </div>

        <div className="space-y-1.5 pt-1">
          {mockup.rows.slice(0, 2).map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10"
            >
              <span className="text-[11px] font-medium text-slate-200 truncate">
                {row.name}
              </span>
              <span
                className={`px-2 py-0.5 rounded-md text-[10px] font-mono shrink-0 ${colors.badge}`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mockup.variant === "workflow") {
    return (
      <div className="h-52 w-full bg-gradient-to-br from-[#191326] via-[#110D1B] to-[#09080E] p-4 flex flex-col justify-between text-white select-none">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-300 truncate">
            <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
            {mockup.eyebrow}
          </span>
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${colors.pill} shrink-0`}
          >
            {mockup.metricValue}
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2 my-auto pt-2">
          {mockup.rows.map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.07] border-l-2 border-l-violet-400 border border-white/10"
            >
              <span className="text-[11px] font-medium text-slate-100 truncate">
                {row.name}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-mono shrink-0 ${colors.badge}`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
          <span>{mockup.metricLabel}</span>
          <span>Automated Pipeline</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-52 w-full bg-gradient-to-br from-[#131122] via-[#0E0D18] to-[#09090F] p-4 flex flex-col justify-between text-white select-none">
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-300 truncate">
          <span className={`w-1.5 h-1.5 rounded-full ${colors.dot}`} />
          {mockup.eyebrow}
        </span>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-mono border ${colors.pill} shrink-0`}
        >
          {mockup.metricValue}
        </span>
      </div>

      {typeof mockup.progress === "number" && (
        <div className="pt-2">
          <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-violet-500 to-emerald-400"
              style={{ width: `${mockup.progress}%` }}
            />
          </div>
        </div>
      )}

      <div className="space-y-1.5 my-auto pt-2">
        {mockup.rows.map((row) => (
          <div
            key={row.name}
            className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10"
          >
            <span className="text-[11px] font-medium text-slate-200 truncate">
              {row.name}
            </span>
            <span
              className={`px-2 py-0.5 rounded-md text-[10px] font-mono shrink-0 ${colors.badge}`}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 pt-1">
        <span>{mockup.metricLabel}</span>
        <span>Production Architecture</span>
      </div>
    </div>
  );
}

interface ProjectsProps {
  onInquire: (topic: string) => void;
}

export default function Projects({ onInquire }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section
      id="work"
      className="py-20 sm:py-24 bg-white border-y border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-700 font-semibold">
              • Selected Work &amp; Case Studies
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B12]">
              Products, AI systems &amp; client platforms shipped to production.
            </h2>
            <p className="text-base text-slate-600">
              A mix of flagship Observation Labs platforms, AI builds, SaaS
              architectures, and live client portals. Click any build for
              architecture &amp; outcomes.
            </p>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#0B0B12] text-white shadow-sm"
                      : "bg-[#FAF9F6] text-slate-600 border border-slate-900/10 hover:border-violet-300 hover:text-violet-700"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group rounded-3xl bg-[#FAF9F6] border border-slate-900/10 overflow-hidden flex flex-col hover:border-violet-300 hover:shadow-card transition-all duration-300"
            >
              <div
                onClick={() => setSelectedProject(project)}
                className="relative overflow-hidden border-b border-slate-900/10 cursor-pointer"
              >
                {project.image ? (
                  <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                ) : project.mockup ? (
                  <ProductMockupPreview mockup={project.mockup} />
                ) : null}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-violet-100 text-violet-800 text-[11px] font-semibold">
                      {project.organization}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {project.period}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0B0B12] group-hover:text-violet-700 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-900/10 text-[11px] font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-2 py-1 rounded-md bg-white border border-slate-900/10 text-[11px] font-mono text-slate-500">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-900/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0B0B12] hover:text-violet-700 transition-colors"
                  >
                    <FiLayers className="w-3.5 h-3.5" />
                    Case Study
                  </button>

                  <div className="flex items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View GitHub repository for ${project.title}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-slate-900/10 text-xs font-medium text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
                      >
                        <FiGithub className="w-3.5 h-3.5" />
                        Code
                      </a>
                    )}
                    {project.videoUrl && (
                      <a
                        href={project.videoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Watch demo for ${project.title}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-white border border-slate-900/10 text-xs font-medium text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
                      >
                        <FiVideo className="w-3.5 h-3.5" />
                        Demo
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0B0B12] text-white text-xs font-semibold hover:bg-violet-700 transition-colors"
                      >
                        Live
                        <FiArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(topic) => {
          onInquire(topic);
          const contactEl = document.getElementById("contact");
          if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
        }}
      />
    </section>
  );
}
