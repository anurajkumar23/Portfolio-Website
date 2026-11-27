import React from "react";
import { DELIVERY_STEPS } from "@/data/portfolioData";

export default function Process() {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto rounded-[28px] bg-[#0B0B12] text-white p-6 sm:p-10 lg:p-12 border border-white/10 shadow-glow relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-grid opacity-70 pointer-events-none" />
        <div
          className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full pointer-events-none opacity-30 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(124,58,237,0.75) 0%, rgba(11,11,18,0) 70%)",
          }}
        />

        <div className="relative space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-8">
            <div className="space-y-2 max-w-2xl">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-300">
                • Delivery Workflow
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                How we ship from requirement to live production—without chaos.
              </h2>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center justify-center self-start lg:self-auto px-5 py-2.5 rounded-full bg-white text-[#0B0B12] text-sm font-semibold hover:bg-violet-200 transition-colors shrink-0"
            >
              Start Step 01 Today →
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DELIVERY_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-violet-400/50 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-violet-500/20 text-violet-200 border border-violet-400/30">
                      STEP {item.step}
                    </span>
                    <span className="font-mono text-[11px] text-emerald-300">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
