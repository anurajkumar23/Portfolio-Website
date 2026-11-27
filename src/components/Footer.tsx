"use client";

import React from "react";
import {
  FiArrowUpRight,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiPhone,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PROFILE } from "@/data/portfolioData";

interface FooterProps {
  onOpenResume: () => void;
  onOpenConnect: () => void;
}

export default function Footer({ onOpenResume, onOpenConnect }: FooterProps) {
  return (
    <>
      <footer className="bg-[#0B0B12] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pb-16">
          <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white text-[#0B0B12] flex items-center justify-center font-display font-bold text-sm">
                  {PROFILE.shortName}
                </div>
                <div>
                  <div className="font-display font-bold text-lg">
                    {PROFILE.name}
                  </div>
                  <div className="text-xs text-violet-300">{PROFILE.role}</div>
                </div>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed max-w-md">
                Full-Stack &amp; AI Product Engineer helping startups, founders,
                and agencies build and fix production web apps fast. Based in
                Patna, India · working with teams globally.
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-violet-600 flex items-center justify-center transition-colors"
                >
                  <FiLinkedin className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-violet-600 flex items-center justify-center transition-colors"
                >
                  <FiGithub className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-emerald-600 flex items-center justify-center transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-violet-600 flex items-center justify-center transition-colors"
                >
                  <FiMail className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="md:col-span-3 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Navigation
              </p>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About &amp; Leadership
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-white transition-colors">
                    Selected Work
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a
                    href="#experience"
                    className="hover:text-white transition-colors"
                  >
                    Experience &amp; Education
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQs
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-3">
              <p className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Company &amp; Direct Links
              </p>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <a
                    href={PROFILE.companyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-violet-300 transition-colors"
                  >
                    Observation Labs LLP (observationlabs.in)
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="inline-flex items-center gap-1.5 hover:text-violet-300 transition-colors text-left"
                  >
                    Preview Resume (2026 PDF)
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </li>
                <li className="text-slate-400">
                  Direct: {PROFILE.phoneDisplay} · {PROFILE.email}
                </li>
                <li className="text-slate-400">
                  Company: {PROFILE.companyEmail}
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>
              © {new Date().getFullYear()} {PROFILE.name}. Co-Founder,
              Observation Labs LLP.
            </p>
            <p>Next.js · TypeScript · Tailwind CSS</p>
          </div>
        </div>
      </footer>

      <div
        className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2"
        aria-label="Floating quick contact actions"
      >
        <a
          href={`mailto:${PROFILE.email}`}
          title={`Email ${PROFILE.email}`}
          aria-label="Send email to Anuraj Kumar"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white text-[#0B0B12] border border-slate-900/15 shadow-lg hover:bg-violet-600 hover:text-white hover:border-violet-600 flex items-center justify-center transition-all hover:scale-105"
        >
          <FiMail className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
        </a>

        <button
          type="button"
          onClick={onOpenConnect}
          title="Quick Contact & Call"
          aria-label="Open quick contact modal"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B0B12] text-white border border-white/20 shadow-lg hover:bg-violet-700 flex items-center justify-center transition-all hover:scale-105"
        >
          <FiPhone className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
        </button>

        <a
          href={PROFILE.whatsappUrl}
          target="_blank"
          rel="noreferrer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp with Anuraj Kumar"
          className="inline-flex items-center gap-2 h-10 sm:h-11 px-3.5 sm:px-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold shadow-lg transition-all hover:scale-105"
        >
          <FaWhatsapp className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          <span className="hidden sm:inline">WhatsApp</span>
        </a>
      </div>
    </>
  );
}
