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

interface ConsultantTemplateMinimalProps {
  data: ConsultantTemplateData;
  showPreloader?: boolean;
}

export function ConsultantTemplateMinimal({ data, showPreloader = true }: ConsultantTemplateMinimalProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [, setPreloaderComplete] = useState(!showPreloader);

  // Use theme accent color or default to stone-800
  const accentColor = data.theme.accentColor || "#292524";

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
        <main className="minimal-template min-h-screen bg-amber-50/50 text-stone-800" style={{ fontFamily: '"SF Pro Display", system-ui, sans-serif' }}>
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
