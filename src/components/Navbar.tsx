"use client";

import React, { useEffect, useState } from "react";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { PROFILE } from "@/data/portfolioData";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Contact", href: "#contact" },
];

interface NavbarProps {
  onOpenConnect: () => void;
}

export default function Navbar({ onOpenConnect }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sectionIds = [
      "home",
      ...NAV_ITEMS.map((item) => item.href.replace("#", "")),
    ];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id === "home" ? "" : entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const handleLinkClick = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF9F6]/90 backdrop-blur-md border-b border-slate-900/10 shadow-sm"
          : "bg-[#FAF9F6]/75 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-[72px] flex items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-10 h-10 rounded-xl bg-[#0B0B12] text-white flex items-center justify-center font-display font-bold text-sm tracking-tight shadow-sm group-hover:bg-violet-700 transition-colors">
              {PROFILE.shortName}
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-violet-500 ring-2 ring-[#FAF9F6]" />
            </div>
            <div className="leading-tight">
              <div className="font-display font-bold text-base text-[#0B0B12] tracking-tight">
                {PROFILE.name}
              </div>
              <div className="text-[11px] font-medium text-slate-500">
                Co-Founder · Observation Labs
              </div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-violet-50 text-violet-700"
                      : "text-slate-600 hover:text-[#0B0B12] hover:bg-slate-900/5"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={PROFILE.companyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium text-slate-700 border border-slate-900/10 bg-white hover:border-violet-300 hover:text-violet-700 transition-colors whitespace-nowrap shrink-0"
            >
              Observation Labs
              <FiArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>
            <button
              type="button"
              onClick={onOpenConnect}
              className="inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-semibold bg-[#0B0B12] text-white hover:bg-violet-700 transition-colors shadow-sm whitespace-nowrap shrink-0"
            >
              Let&apos;s Talk
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-900/10 bg-white text-[#0B0B12] hover:bg-slate-50 transition-colors"
          >
            {mobileOpen ? <FiX className="w-5 h-5" /> : <FiMenu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-900/10 bg-[#FAF9F6] px-4 py-5 shadow-lg">
          <div className="max-w-7xl mx-auto flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleLinkClick}
                className="px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-violet-50 hover:text-violet-700 transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 pt-3 border-t border-slate-900/10 grid grid-cols-2 gap-2.5">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
              >
                <FaWhatsapp className="w-4 h-4" />
                WhatsApp
              </a>
              <a
                href="#contact"
                onClick={handleLinkClick}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-full text-sm font-semibold bg-[#0B0B12] text-white hover:bg-violet-700 transition-colors"
              >
                Start a Project
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
