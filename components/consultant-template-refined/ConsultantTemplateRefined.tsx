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
  FAQ,
  Contact,
  Footer,
  Preloader,
} from "./sections";

interface ConsultantTemplateRefinedProps {
  data: ConsultantTemplateData;
  showPreloader?: boolean;
}

export function ConsultantTemplateRefined({ data, showPreloader = true }: ConsultantTemplateRefinedProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [, setPreloaderComplete] = useState(!showPreloader);

  // Use theme accent color or default to deep teal
  const accentColor = data.theme.accentColor || "#0d7377";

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
        <main className="min-h-screen bg-gradient-to-b from-neutral-50 to-neutral-100 text-neutral-900">
          <PreviewBanner showNotes={showNotes} setShowNotes={setShowNotes} accentColor={accentColor} />
          <Navigation consultant={data.consultant} hero={data.hero} accentColor={accentColor} />
          <Hero consultant={data.consultant} hero={data.hero} accentColor={accentColor} />
          <Problem data={data.painPoints} accentColor={accentColor} />
          <Qualifier data={data.qualifiers} accentColor={accentColor} />
          <Services data={data.services} accentColor={accentColor} />
          <Process data={data.process} accentColor={accentColor} />
          <CaseStudies data={data.caseStudies} accentColor={accentColor} />
          <Testimonials data={data.testimonials} accentColor={accentColor} />
          <Bio data={data.bio} consultant={data.consultant} accentColor={accentColor} heroHeadshot={data.hero.headshot} />
          <FAQ data={data.faq} accentColor={accentColor} />
          <Contact data={data.contact} accentColor={accentColor} />
          <Footer consultant={data.consultant} accentColor={accentColor} />
        </main>
      </SmoothScroll>
    </PreviewContext.Provider>
  );
}
