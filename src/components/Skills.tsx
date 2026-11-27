import React from "react";
import { SKILL_GROUPS } from "@/data/portfolioData";

export default function Skills() {
  return (
    <section id="capabilities" className="py-20 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-700 font-semibold">
            • Technical Stack &amp; Domains
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B12]">
            Full-spectrum IT capabilities across every layer.
          </h2>
          <p className="text-base text-slate-600">
            End-to-end engineering across web &amp; mobile apps, custom CRM/ERP
            systems, AI/ML models, DevOps cloud infrastructure, technical SEO,
            and interactive game builds.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-3xl bg-white border border-slate-900/10 p-6 sm:p-7 shadow-sm hover:border-violet-300 transition-colors"
            >
              <h3 className="font-display text-lg sm:text-xl font-bold text-[#0B0B12]">
                {group.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                {group.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-xl bg-[#FAF9F6] border border-slate-900/10 text-xs font-medium text-slate-800 hover:border-violet-300 hover:bg-violet-50/50 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
