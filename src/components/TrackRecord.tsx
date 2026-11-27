import React from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { PROFILE, TRACK_RECORD } from "@/data/portfolioData";

export default function TrackRecord() {
  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto rounded-[28px] bg-[#0B0B12] text-white relative overflow-hidden border border-white/10 shadow-glow">
        <div className="absolute inset-0 bg-dark-grid opacity-80 pointer-events-none" />
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full pointer-events-none opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.7) 0%, rgba(11,11,18,0) 70%)",
          }}
        />

        <div className="relative p-6 sm:p-10 lg:p-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-300">
                • Track Record &amp; Studio Backing
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Shipping reliable software—solo or with our Observation Labs team.
              </h2>
            </div>
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full bg-white text-[#0B0B12] text-sm font-semibold hover:bg-violet-200 transition-colors shrink-0"
            >
              Visit Observation Labs LLP
              <FiArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8">
            {TRACK_RECORD.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 hover:border-violet-400/50 transition-colors"
              >
                <div className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {item.value}
                </div>
                <div className="text-sm font-semibold text-violet-300 mt-1">
                  {item.label}
                </div>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
