"use client";

import React, { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { FAQS, PROFILE } from "@/data/portfolioData";

export default function FAQ() {
  const [openId, setOpenId] = useState<string>(FAQS[0]?.id ?? "");

  return (
    <section
      id="faq"
      className="py-20 sm:py-24 bg-[#FAF9F6] border-t border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-700 font-semibold">
              • Common Questions
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B12]">
              Everything founders &amp; clients usually ask before starting.
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Clear answers on kickoff timelines, white-label agency NDAs,
              custom IT scope, pricing models, and code ownership.
            </p>
            <div className="pt-2">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white border border-slate-900/15 text-sm font-semibold text-[#0B0B12] hover:border-emerald-500 hover:text-emerald-700 transition-colors shadow-sm"
              >
                <FaWhatsapp className="w-4 h-4 text-emerald-600" />
                Ask directly on WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            {FAQS.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "bg-white border-violet-300 shadow-sm"
                      : "bg-white/80 border-slate-900/10 hover:border-slate-900/20"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? "" : faq.id)}
                    className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#0B0B12]">
                      {faq.question}
                    </span>
                    <FiChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-violet-700" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-slate-900/5 pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
