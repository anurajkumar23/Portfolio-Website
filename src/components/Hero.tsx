"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiFileText,
  FiGithub,
  FiLinkedin,
  FiMail,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PROFILE } from "@/data/portfolioData";

interface HeroProps {
  onOpenResume: () => void;
}

export default function Hero({ onOpenResume }: HeroProps) {
  return (
    <section
      id="home"
      className="relative pt-24 pb-10 sm:pt-28 sm:pb-14 overflow-hidden bg-[#FAF9F6]"
    >
      <div className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />
      <div
        className="absolute -top-32 right-0 w-[520px] h-[520px] rounded-full pointer-events-none opacity-45 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(124,58,237,0.18) 0%, rgba(250,249,246,0) 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-slate-900/10 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-slate-700">
                {PROFILE.availability}
              </span>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-700 font-semibold">
                • {PROFILE.role} · {PROFILE.secondaryRole}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.2rem] font-extrabold tracking-tight text-[#0B0B12] leading-[1.08]">
                Engineering{" "}
                <span className="text-violet-700">
                  websites, apps, CRM/ERP &amp; AI
                </span>{" "}
                built for real scale.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {PROFILE.subheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#0B0B12] text-white text-sm font-semibold hover:bg-violet-700 transition-all shadow-soft"
              >
                Start a Project
                <FiArrowRight className="w-4 h-4" />
              </a>

              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white text-[#0B0B12] border border-slate-900/15 text-sm font-semibold hover:border-emerald-500 hover:text-emerald-700 transition-all shadow-sm"
              >
                <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                WhatsApp Me
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-full bg-white border border-slate-900/10 text-sm font-semibold text-slate-700 hover:border-violet-300 hover:text-violet-700 hover:bg-violet-50 transition-colors shadow-sm"
              >
                <FiFileText className="w-4 h-4" />
                Resume Preview
              </button>
            </div>

            <div className="pt-4 border-t border-slate-900/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-900/10 text-xs font-medium text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
                >
                  <FiLinkedin className="w-3.5 h-3.5" />
                  LinkedIn
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-900/10 text-xs font-medium text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
                >
                  <FiGithub className="w-3.5 h-3.5" />
                  GitHub
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-900/10 text-xs font-medium text-slate-700 hover:border-violet-300 hover:text-violet-700 transition-colors"
                >
                  <FiMail className="w-3.5 h-3.5" />
                  {PROFILE.email}
                </a>
              </div>
              <span className="text-xs font-medium text-slate-500">
                {PROFILE.quickStartNote}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative max-w-md mx-auto">
              <div className="relative rounded-[28px] bg-gradient-to-b from-[#17122B] via-[#100D1E] to-[#0B0B12] border border-slate-900/10 shadow-glow overflow-hidden pt-5 px-6">
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 20%, rgba(139,92,246,0.34) 0%, rgba(11,11,18,0) 65%)",
                  }}
                />
                <div className="relative flex items-center justify-between text-[11px] font-mono text-slate-300 mb-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/10">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                    Founder Profile
                  </span>
                  <span className="text-slate-400">Patna · Remote</span>
                </div>

                <div className="relative flex justify-center">
                  <Image
                    src="/images/anuraj.png"
                    alt="Anuraj Kumar — Co-Founder of Observation Labs LLP"
                    width={400}
                    height={400}
                    priority
                    className="w-full max-w-[360px] h-[330px] sm:h-[350px] object-contain object-bottom drop-shadow-2xl select-none"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B0B12] via-[#0B0B12]/70 to-transparent pointer-events-none" />
                </div>

                <div className="relative -mt-6 mb-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 text-white">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-mono uppercase tracking-wider text-violet-300">
                        Observation Labs LLP
                      </p>
                      <p className="font-display font-bold text-base mt-0.5">
                        80+ Projects · 15+ Agencies
                      </p>
                    </div>
                    <a
                      href={PROFILE.companyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white text-[#0B0B12] text-xs font-semibold hover:bg-violet-200 transition-colors shrink-0"
                    >
                      Site
                      <FiArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-3 gap-1.5 text-center">
                    {[
                      "Web & Apps",
                      "CRM / ERP",
                      "AI / ML",
                      "DevOps",
                      "SEO",
                      "Game Dev",
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-md bg-white/10 text-[11px] font-medium text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
