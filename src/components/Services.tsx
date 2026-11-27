"use client";

import React from "react";
import {
  FiArrowRight,
  FiBriefcase,
  FiCheck,
  FiCode,
  FiCpu,
  FiPlay,
  FiServer,
  FiSmartphone,
  FiTrendingUp,
  FiZap,
} from "react-icons/fi";
import { SERVICES } from "@/data/portfolioData";

const ICON_MAP: Record<string, React.ReactNode> = {
  "web-dev": <FiCode className="w-5 h-5" />,
  "app-dev": <FiSmartphone className="w-5 h-5" />,
  "crm-erp": <FiBriefcase className="w-5 h-5" />,
  "ai-ml": <FiCpu className="w-5 h-5" />,
  devops: <FiServer className="w-5 h-5" />,
  seo: <FiTrendingUp className="w-5 h-5" />,
  "game-dev": <FiPlay className="w-5 h-5" />,
  "custom-it": <FiZap className="w-5 h-5" />,
};

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const handleSelect = (title: string) => {
    onSelectService(title);
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 sm:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-700 font-semibold">
              • Full-Spectrum IT &amp; Engineering Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B12]">
              Every IT &amp; software solution—tailored to your requirement.
            </h2>
            <p className="text-base text-slate-600">
              From websites, mobile apps, and custom CRM/ERP software to AI/ML,
              DevOps, SEO, and game development—executed solo or with our full
              team at Observation Labs LLP.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              handleSelect("Custom Software / End-to-End IT Requirement")
            }
            className="inline-flex items-center gap-2 self-start lg:self-auto px-5 py-2.5 rounded-full bg-white border border-slate-900/15 text-sm font-semibold text-[#0B0B12] hover:border-violet-400 hover:text-violet-700 transition-colors shrink-0"
          >
            Share any custom requirement
            <FiArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="rounded-3xl bg-white border border-slate-900/10 p-6 flex flex-col justify-between gap-5 hover:border-violet-300 hover:shadow-card transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-violet-50 text-violet-700 border border-violet-200/70 flex items-center justify-center">
                    {ICON_MAP[service.id] || <FiCode className="w-5 h-5" />}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[#FAF9F6] border border-slate-900/10 font-mono text-[11px] font-medium text-slate-600">
                    {service.badge}
                  </span>
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-[#0B0B12] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-1">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                    >
                      <FiCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleSelect(service.title)}
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#FAF9F6] border border-slate-900/10 text-xs sm:text-sm font-semibold text-[#0B0B12] hover:bg-[#0B0B12] hover:text-white transition-colors"
              >
                <span>Inquire about this</span>
                <FiArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl bg-[#0B0B12] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5 border border-white/10">
          <div className="space-y-1 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-violet-300">
              Custom IT &amp; Software Partner
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold">
              Need a custom CRM, ERP, game, AI system, or hybrid IT setup?
            </h3>
            <p className="text-sm text-slate-400">
              Tell us what your business needs—we scope the architecture, share
              a clear roadmap, and execute end-to-end.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              handleSelect("Custom Software / End-to-End IT Requirement")
            }
            className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-3 rounded-full bg-white text-[#0B0B12] text-sm font-semibold hover:bg-violet-200 transition-colors shrink-0"
          >
            Discuss Custom Requirement
            <FiArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
