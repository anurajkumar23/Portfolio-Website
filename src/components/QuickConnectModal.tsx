"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiCheck,
  FiCopy,
  FiFileText,
  FiMail,
  FiPhone,
  FiSend,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PROFILE, SERVICES } from "@/data/portfolioData";

interface QuickConnectModalProps {
  open: boolean;
  onClose: () => void;
  onOpenResume: () => void;
  defaultService?: string;
}

export default function QuickConnectModal({
  open,
  onClose,
  onOpenResume,
  defaultService,
}: QuickConnectModalProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(
    defaultService || "Website & SaaS Development"
  );
  const [details, setDetails] = useState("");
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (defaultService) setService(defaultService);
  }, [defaultService]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const serviceOptions = [
    ...SERVICES.map((s) => s.title),
    "Custom Software / End-to-End IT Requirement",
    "Agency Partnership (Observation Labs LLP)",
  ];

  const buildMessage = () => {
    const note =
      details.trim() || `Please connect with me regarding ${service}.`;
    return [
      `Hi Anuraj,`,
      ``,
      `Name: ${name.trim()}`,
      `Phone / Email: ${contact.trim()}`,
      `Requirement: ${service}`,
      ``,
      `Details:`,
      note,
    ].join("\n");
  };

  const validate = () => {
    if (!name.trim() || !contact.trim()) {
      setError("Please enter your name and phone number or email.");
      return false;
    }
    setError("");
    return true;
  };

  const handleWhatsAppEnquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const text = encodeURIComponent(buildMessage());
    window.open(
      `https://wa.me/${PROFILE.phoneRaw}?text=${text}`,
      "_blank",
      "noopener,noreferrer"
    );
    setStatusMessage("Opened WhatsApp with your enquiry details.");
  };

  const handleEmailEnquiry = () => {
    if (!validate()) return;
    const subject = encodeURIComponent(
      `Project Enquiry: ${service} — ${name.trim()}`
    );
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatusMessage("Opened your email client with your enquiry ready.");
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B0B12]/70 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-enquiry-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            className="relative w-full max-w-lg rounded-3xl bg-white border border-slate-900/10 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0B0B12] text-white px-6 py-5 relative">
              <button
                type="button"
                onClick={onClose}
                aria-label="Close enquiry popup"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
              >
                <FiX className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-[11px] font-medium mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Free Consultation · Replies in ~2–4 hrs
              </div>
              <h3
                id="quick-enquiry-title"
                className="font-display text-xl sm:text-2xl font-bold pr-8"
              >
                Start a Project / Quick Enquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                Websites, Mobile Apps, CRM/ERP, AI/ML, DevOps, SEO &amp; Custom
                Software — share your requirement below.
              </p>
            </div>

            <form onSubmit={handleWhatsAppEnquiry} className="p-6 space-y-3.5">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="popup-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Your Name *
                  </label>
                  <input
                    id="popup-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aman Verma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-slate-900/15 text-sm text-[#0B0B12] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="popup-contact"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Phone / WhatsApp or Email *
                  </label>
                  <input
                    id="popup-contact"
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+91 ... or you@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-slate-900/15 text-sm text-[#0B0B12] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="popup-service"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  What do you want to build?
                </label>
                <select
                  id="popup-service"
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-slate-900/15 text-sm text-[#0B0B12] focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600"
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
                  htmlFor="popup-details"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Project Brief{" "}
                  <span className="font-normal text-slate-400">(Optional)</span>
                </label>
                <textarea
                  id="popup-details"
                  rows={2}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Briefly share your timeline, idea, or issue..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF9F6] border border-slate-900/15 text-sm text-[#0B0B12] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-600/30 focus:border-violet-600 resize-none"
                />
              </div>

              {error && (
                <p className="text-xs text-rose-600 font-medium bg-rose-50 border border-rose-200 rounded-xl px-3 py-2">
                  {error}
                </p>
              )}

              {statusMessage && (
                <p className="text-xs text-emerald-700 font-medium bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                  {statusMessage}
                </p>
              )}

              <div className="grid sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors shadow-sm"
                >
                  <FaWhatsapp className="w-4 h-4" />
                  Submit via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleEmailEnquiry}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full bg-[#0B0B12] hover:bg-violet-700 text-white text-sm font-semibold transition-colors"
                >
                  <FiSend className="w-4 h-4" />
                  Submit via Email
                </button>
              </div>

              <div className="pt-3 border-t border-slate-900/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`tel:+${PROFILE.phoneRaw}`}
                    className="inline-flex items-center gap-1 hover:text-violet-700 font-medium"
                  >
                    <FiPhone className="w-3.5 h-3.5 text-violet-700" />
                    {PROFILE.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 hover:text-violet-700 font-medium"
                  >
                    {copiedEmail ? (
                      <>
                        <FiCheck className="w-3.5 h-3.5 text-emerald-600" />
                        Copied Mail
                      </>
                    ) : (
                      <>
                        <FiMail className="w-3.5 h-3.5 text-violet-700" />
                        <FiCopy className="w-3 h-3 text-slate-400" />
                        Copy Email
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenResume();
                  }}
                  className="inline-flex items-center gap-1 text-violet-700 font-semibold hover:underline"
                >
                  <FiFileText className="w-3.5 h-3.5" />
                  Resume
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
