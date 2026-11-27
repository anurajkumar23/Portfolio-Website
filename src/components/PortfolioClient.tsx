"use client";

import React, { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrackRecord from "@/components/TrackRecord";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ResumeModal from "@/components/ResumeModal";
import QuickConnectModal from "@/components/QuickConnectModal";

const CONNECT_STORAGE_KEY = "ak_connect_prompted";

export default function PortfolioClient() {
  const [selectedService, setSelectedService] = useState("");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const suppressAutoPopupRef = useRef(false);

  const markPrompted = () => {
    suppressAutoPopupRef.current = true;
    try {
      sessionStorage.setItem(CONNECT_STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  const openConnect = () => {
    markPrompted();
    setConnectOpen(true);
  };

  const handleSelectInquiry = (topic: string) => {
    markPrompted();
    setSelectedService(topic);
  };

  useEffect(() => {
    try {
      if (sessionStorage.getItem(CONNECT_STORAGE_KEY) === "1") {
        suppressAutoPopupRef.current = true;
        return;
      }
    } catch {
      // Ignore storage read failures
    }

    const triggerAutoPopup = () => {
      if (suppressAutoPopupRef.current || resumeOpen || connectOpen) return;
      const contactEl = document.getElementById("contact");
      if (contactEl && contactEl.getBoundingClientRect().top < window.innerHeight * 0.75) {
        return;
      }
      markPrompted();
      setConnectOpen(true);
    };

    const timer = window.setTimeout(triggerAutoPopup, 4500);

    const onScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) return;
      const ratio = window.scrollY / scrollable;
      if (ratio >= 0.25 && ratio < 0.78) {
        triggerAutoPopup();
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [resumeOpen, connectOpen]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenConnect={openConnect} />
      <main className="flex-1">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <TrackRecord />
        <About />
        <Projects onInquire={handleSelectInquiry} />
        <Services onSelectService={handleSelectInquiry} />
        <Process />
        <Experience />
        <Skills />
        <FAQ />
        <Contact selectedService={selectedService} />
      </main>
      <Footer
        onOpenResume={() => setResumeOpen(true)}
        onOpenConnect={openConnect}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <QuickConnectModal
        open={connectOpen}
        onClose={() => setConnectOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
        defaultService={selectedService}
      />
    </div>
  );
}
