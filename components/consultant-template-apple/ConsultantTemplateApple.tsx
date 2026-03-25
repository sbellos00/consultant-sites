"use client";

import { useState, useEffect } from "react";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";
import { PreviewContext, PreviewBanner, SmoothScroll } from "./shared";
import {
  Navigation,
  Hero,
  Problem,
  Qualifier,
  Services,
  Process,
  CaseStudies,
  Testimonials,
  Bio,
  PersonalNote,
  FAQ,
  Contact,
  Footer,
  Preloader,
} from "./sections";

interface ConsultantTemplateAppleProps {
  data: ConsultantTemplateData;
  showPreloader?: boolean;
}

export function ConsultantTemplateApple({ data, showPreloader = true }: ConsultantTemplateAppleProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [preloaderComplete, setPreloaderComplete] = useState(!showPreloader);

  // Use theme accent color or default to Apple blue
  const accentColor = data.theme.accentColor || "#0071e3";

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPreloaderComplete(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <PreviewContext.Provider value={{ showNotes }}>
      {showPreloader && (
        <Preloader
          consultantName={data.consultant.name}
          onComplete={() => setPreloaderComplete(true)}
        />
      )}
      <SmoothScroll>
        <main className="apple-template min-h-screen bg-white text-[#1d1d1f] selection:bg-[#0071e3]/20">
          <PreviewBanner showNotes={showNotes} setShowNotes={setShowNotes} />
          <Navigation consultant={data.consultant} accentColor={accentColor} />
          <Hero consultant={data.consultant} hero={data.hero} accentColor={accentColor} />
          <Problem data={data.painPoints} accentColor={accentColor} />
          <Qualifier data={data.qualifiers} accentColor={accentColor} />
          <Services data={data.services} accentColor={accentColor} />
          <Process data={data.process} accentColor={accentColor} />
          <CaseStudies data={data.caseStudies} accentColor={accentColor} />
          <Testimonials data={data.testimonials} accentColor={accentColor} />
          <Bio data={data.bio} consultant={data.consultant} accentColor={accentColor} heroHeadshot={data.hero.headshot} />
          {data.personalNote && <PersonalNote data={data.personalNote} accentColor={accentColor} />}
          <FAQ data={data.faq} accentColor={accentColor} />
          <Contact data={data.contact} accentColor={accentColor} />
          <Footer consultant={data.consultant} accentColor={accentColor} />
        </main>
      </SmoothScroll>
    </PreviewContext.Provider>
  );
}
