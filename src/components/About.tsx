import React from "react";
import { FiArrowRight, FiCheckCircle, FiMapPin } from "react-icons/fi";
import { ENGAGEMENT_MODELS, PROFILE } from "@/data/portfolioData";

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-700 font-semibold">
                • About &amp; Leadership
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B12] leading-tight">
                Founder accountability with hands-on full-stack depth.
              </h2>
            </div>

            <div className="space-y-4 text-slate-600 text-base leading-relaxed">
              <p>
                I&apos;m <strong className="text-[#0B0B12]">Anuraj Kumar</strong>,
                a Full-Stack Developer and Co-Founder at{" "}
                <a
                  href={PROFILE.companyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-violet-700 font-semibold underline decoration-violet-300 underline-offset-4 hover:text-violet-900"
                >
                  Observation Labs LLP
                </a>
                , where we help startups, businesses, and 15+ partner agencies
                design, engineer, and deliver digital products without chaos.
              </p>
              <p>
                Alongside leading delivery at Observation Labs, I serve as a
                Senior Software Developer at{" "}
                <strong className="text-[#0B0B12]">Agnistoka Technology</strong>,
                building React, Next.js, React Native, Node.js, and AWS
                systems while mentoring junior engineers and partnering directly
                with founders on product roadmaps.
              </p>
              <p>
                Whether you need a custom business website, Android/iOS app,
                tailored CRM or ERP software, AI/ML automation, AWS DevOps
                pipeline, technical SEO growth, or an interactive game build—I
                turn complex client requirements into clean, reliable products.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-slate-900/10">
                <FiMapPin className="w-4 h-4 text-violet-700 shrink-0" />
                <span className="text-sm font-medium text-slate-700">
                  {PROFILE.location}
                </span>
              </div>
              <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-white border border-slate-900/10">
                <FiCheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span className="text-sm font-medium text-slate-700">
                  B.Eng CSE (UIT Burdwan · 7.8 CGPA)
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white border border-slate-900/10 p-6 sm:p-8 shadow-card space-y-6">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-900/10">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-700 font-semibold">
                    How I Partner With Teams
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#0B0B12] mt-1">
                    Engagement Models
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-200">
                  Starts in ~24h
                </span>
              </div>

              <div className="space-y-4">
                {ENGAGEMENT_MODELS.map((item) => (
                  <div
                    key={item.tag}
                    className="flex gap-4 p-4 rounded-2xl bg-[#FAF9F6] border border-slate-900/5 hover:border-violet-300 transition-colors"
                  >
                    <span className="font-mono text-xs font-bold text-violet-700 bg-violet-100 h-7 w-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                      {item.tag}
                    </span>
                    <div>
                      <h4 className="font-display font-bold text-sm sm:text-base text-[#0B0B12]">
                        {item.title}
                      </h4>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-slate-500">
                  Languages: English (Professional) · Hindi (Native)
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-[#0B0B12] transition-colors"
                >
                  Discuss your requirement
                  <FiArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
