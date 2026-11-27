"use client";

import React, { useMemo, useState } from "react";
import { FiAward, FiBriefcase, FiMapPin } from "react-icons/fi";
import { EXPERIENCE } from "@/data/portfolioData";

type TabType = "all" | "work" | "education";

export default function Experience() {
  const [tab, setTab] = useState<TabType>("all");

  const items = useMemo(() => {
    if (tab === "all") return EXPERIENCE;
    return EXPERIENCE.filter((item) => item.type === tab);
  }, [tab]);

  return (
    <section
      id="experience"
      className="py-20 sm:py-24 bg-white border-y border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-700 font-semibold">
              • Career &amp; Education
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B12]">
              Experience, leadership &amp; engineering milestones.
            </h2>
            <p className="text-base text-slate-600">
              From university engineering leadership to full-stack product roles
              and co-founding Observation Labs LLP.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Timeline" },
              { id: "work", label: "Work & Leadership" },
              { id: "education", label: "Education & Early" },
            ].map((option) => {
              const active = tab === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setTab(option.id as TabType)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? "bg-[#0B0B12] text-white"
                      : "bg-[#FAF9F6] text-slate-600 border border-slate-900/10 hover:border-violet-300 hover:text-violet-700"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-[#FAF9F6] border border-slate-900/10 p-6 sm:p-7 hover:border-violet-300 transition-colors"
            >
              <div className="grid lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-4 space-y-1.5">
                  <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-violet-700">
                    {item.type === "work" ? (
                      <FiBriefcase className="w-3.5 h-3.5" />
                    ) : (
                      <FiAward className="w-3.5 h-3.5" />
                    )}
                    <span>{item.period}</span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B0B12]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-semibold text-slate-700">
                    {item.organization}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-slate-900/10 text-[11px] font-medium text-slate-600">
                      {item.employmentType}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                      <FiMapPin className="w-3 h-3" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-3.5">
                  <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                    {item.summary}
                  </p>
                  {item.highlights.length > 0 && (
                    <ul className="space-y-1.5">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-sm text-slate-600"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-violet-600 mt-2 shrink-0" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-white border border-slate-900/10 text-[11px] font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
