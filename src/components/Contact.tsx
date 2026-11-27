"use client";

import React, { useEffect, useState } from "react";
import {
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiCopy,
  FiGithub,
  FiGlobe,
  FiLinkedin,
  FiMail,
  FiMessageSquare,
  FiPhone,
  FiSend,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PROFILE, SERVICES } from "@/data/portfolioData";

const TIMELINE_OPTIONS = [
  "Urgent · Within 24–48 hours",
  "This Month",
  "Flexible / Ongoing Retainer",
];

const BUDGET_OPTIONS = [
  "Let's Discuss",
  "< ₹25k",
  "₹25k – ₹1L",
  "₹1L+ / Enterprise",
  "$1k – $5k+ Global",
];

interface ContactProps {
  selectedService: string;
}

export default function Contact({ selectedService }: ContactProps) {
  const [name, setName] = useState("");
  const [contactInfo, setContactInfo] = useState("");
  const [service, setService] = useState(
    selectedService || "Website & SaaS Development"
  );
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [budget, setBudget] = useState(BUDGET_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [feedback, setFeedback] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  const serviceOptions = Array.from(
    new Set([
      ...(selectedService ? [selectedService] : []),
      ...SERVICES.map((s) => s.title),
      "Custom Software / End-to-End IT Requirement",
      "Agency Partnership (Observation Labs LLP)",
      "Senior Engineering / Advisory Role",
    ])
  );

  const buildFormattedBrief = () => {
    return [
      `Hi Anuraj,`,
      ``,
      `Name: ${name.trim() || "Not provided"}`,
      `Contact: ${contactInfo.trim() || "Not provided"}`,
      `Requirement: ${service}`,
      `Timeline: ${timeline}`,
      `Estimated Budget: ${budget}`,
      ``,
      `Project Brief:`,
      message.trim(),
    ].join("\n");
  };

  const validate = () => {
    if (!name.trim() || !contactInfo.trim() || !message.trim()) {
      setError(
        "Please enter your name, email/WhatsApp number, and a brief note about what you need."
      );
      return false;
    }
    setError("");
    return true;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = encodeURIComponent(buildFormattedBrief());
    window.open(
      `https://wa.me/${PROFILE.phoneRaw}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
    setFeedback("Opened WhatsApp with your formatted project brief.");
  };

  const handleEmailSubmit = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(
      `Project Inquiry: ${service} — ${name.trim()}`
    );
    const body = encodeURIComponent(buildFormattedBrief());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFeedback("Opened your email client with the inquiry ready to send.");
  };

  const handleCopyBrief = async () => {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildFormattedBrief());
      setFeedback(
        "Inquiry brief copied to clipboard—you can paste it anywhere."
      );
    } catch {
      setError("Clipboard access was blocked; use WhatsApp or Email directly.");
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-white border-t border-slate-900/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-3 max-w-2xl mb-12">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-violet-700 font-semibold">
            • Contact &amp; Inquiries
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B0B12]">
            Let&apos;s build, fix, or scale your next product.
          </h2>
          <p className="text-base text-slate-600">
            Reach out in one click via WhatsApp, email, call, or send a quick
            project brief below. I typically respond within a few hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 rounded-[28px] bg-[#0B0B12] text-white p-6 sm:p-8 relative overflow-hidden border border-white/10 shadow-glow space-y-6">
            <div
              className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full pointer-events-none opacity-35 blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(124,58,237,0.8) 0%, rgba(11,11,18,0) 70%)",
              }}
            />

            <div className="relative space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-medium">
                <FiClock className="w-3.5 h-3.5" />
                Usually starts within 24 hours
              </div>
              <h3 className="font-display text-2xl font-bold pt-2">
                Direct Contact Channels
              </h3>
              <p className="text-sm text-slate-400">
                Prefer a quick chat or call? Pick whichever channel works best
                for you.
              </p>
            </div>

            <div className="relative space-y-3">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-between px-4 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-colors shadow-sm"
              >
                <span className="flex items-center gap-3">
                  <FaWhatsapp className="w-5 h-5" />
                  <span>
                    Chat on WhatsApp
                    <span className="block text-xs font-normal text-emerald-100">
                      {PROFILE.phoneDisplay} · Fastest response
                    </span>
                  </span>
                </span>
                <FiArrowUpRight className="w-4 h-4" />
              </a>

              <div className="flex items-center justify-between gap-2 px-4 py-3.5 rounded-2xl bg-white/[0.06] border border-white/10">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0"
                >
                  <FiMail className="w-4 h-4 text-violet-300 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-400">
                      Direct Email
                    </span>
                    <span className="block text-sm font-medium text-white truncate">
                      {PROFILE.email}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-slate-200 transition-colors shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <FiCheck className="w-3.5 h-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <FiCopy className="w-3.5 h-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={`tel:+${PROFILE.phoneRaw}`}
                className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-violet-400/50 transition-colors"
              >
                <span className="flex items-center gap-3">
                  <FiPhone className="w-4 h-4 text-violet-300 shrink-0" />
                  <span>
                    <span className="block text-xs text-slate-400">
                      Phone Call
                    </span>
                    <span className="block text-sm font-medium text-white">
                      {PROFILE.phoneDisplay}
                    </span>
                  </span>
                </span>
                <FiArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>

              <a
                href={`mailto:${PROFILE.companyEmail}`}
                className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white/[0.06] border border-white/10 hover:border-violet-400/50 transition-colors"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <FiGlobe className="w-4 h-4 text-violet-300 shrink-0" />
                  <span className="min-w-0">
                    <span className="block text-xs text-slate-400">
                      Observation Labs LLP (Team &amp; Agency)
                    </span>
                    <span className="block text-sm font-medium text-white truncate">
                      {PROFILE.companyEmail}
                    </span>
                  </span>
                </span>
                <FiArrowUpRight className="w-4 h-4 text-slate-400 shrink-0" />
              </a>
            </div>

            <div className="relative pt-4 border-t border-white/10 flex flex-wrap items-center gap-2.5">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors"
              >
                <FiLinkedin className="w-3.5 h-3.5" />
                LinkedIn
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors"
              >
                <FiGithub className="w-3.5 h-3.5" />
                GitHub
              </a>
              <a
                href={PROFILE.companyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-medium text-white transition-colors"
              >
                <FiGlobe className="w-3.5 h-3.5" />
                observationlabs.in
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-[28px] bg-[#FAF9F6] border border-slate-900/10 p-6 sm:p-8 shadow-card">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-violet-100 text-violet-700 flex items-center justify-center">
                <FiMessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#0B0B12]">
                  Send a Quick Project Brief
                </h3>
                <p className="text-xs text-slate-500">
                  Fill this in and dispatch directly to WhatsApp or Email in one
                  click.
                </p>
              </div>
            </div>

            <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rohan Sharma"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-900/15 text-sm text-[#0B0B12] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-info"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Email or WhatsApp Number *
                  </label>
                  <input
                    id="contact-info"
                    type="text"
                    value={contactInfo}
                    onChange={(e) => setContactInfo(e.target.value)}
                    placeholder="you@company.com or +91 ..."
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-900/15 text-sm text-[#0B0B12] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-service"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    What do you need help with?
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-900/15 text-sm text-[#0B0B12] focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-timeline"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    Target Timeline
                  </label>
                  <select
                    id="contact-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-900/15 text-sm text-[#0B0B12] focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600"
                  >
                    {TIMELINE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Estimated Budget{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {BUDGET_OPTIONS.map((option) => {
                    const active = budget === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setBudget(option)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                          active
                            ? "bg-[#0B0B12] text-white"
                            : "bg-white border border-slate-900/15 text-slate-700 hover:border-violet-400 hover:text-violet-700"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-brief"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Project Details / Bug / Goal *
                </label>
                <textarea
                  id="contact-brief"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your requirement—website, mobile app, CRM/ERP, AI/ML, DevOps, SEO, game build, or bug fix..."
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-900/15 text-sm text-[#0B0B12] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 resize-y"
                />
              </div>

              {error && (
                <p className="text-xs sm:text-sm text-rose-600 font-medium bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5">
                  {error}
                </p>
              )}

              {feedback && (
                <p className="text-xs sm:text-sm text-emerald-700 font-medium bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
                  {feedback}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  Send via WhatsApp
                </button>

                <button
                  type="button"
                  onClick={handleEmailSubmit}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-[#0B0B12] hover:bg-violet-700 text-white text-sm font-semibold transition-colors"
                >
                  <FiSend className="w-4 h-4" />
                  Send via Email
                </button>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-full bg-white border border-slate-900/15 hover:border-violet-300 text-slate-700 text-sm font-medium transition-colors"
                >
                  <FiCopy className="w-4 h-4" />
                  Copy Brief
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
