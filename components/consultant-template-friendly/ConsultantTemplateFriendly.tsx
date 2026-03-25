"use client";

import { useState, useEffect } from "react";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";
import { PreviewContext, PreviewBanner, SmoothScroll, WavyDivider, WavyDividerAlt } from "./shared";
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

interface ConsultantTemplateFriendlyProps {
  data: ConsultantTemplateData;
  showPreloader?: boolean;
}

// Color constants for dividers
const CREAM = "#FDF8F3";
const WHITE = "#FFFFFF";

export function ConsultantTemplateFriendly({ data, showPreloader = true }: ConsultantTemplateFriendlyProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [, setPreloaderComplete] = useState(!showPreloader);

  // Use theme accent color or default to warm neutral
  const accentColor = data.theme.accentColor || "#A28F7A";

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
        <main className="friendly-template min-h-screen bg-[#FDF8F3] text-stone-800">
          <PreviewBanner showNotes={showNotes} setShowNotes={setShowNotes} accentColor={accentColor} />
          <Navigation consultant={data.consultant} hero={data.hero} accentColor={accentColor} />

          {/* Hero (cream) */}
          <Hero consultant={data.consultant} hero={data.hero} accentColor={accentColor} />

          {/* Cream → White */}
          <WavyDivider fillTop={CREAM} fillBottom={WHITE} />

          {/* Problem (white) */}
          <Problem data={data.painPoints} accentColor={accentColor} />

          {/* White → Cream */}
          <WavyDividerAlt fillTop={WHITE} fillBottom={CREAM} />

          {/* Qualifier (cream) */}
          <Qualifier data={data.qualifiers} accentColor={accentColor} />

          {/* Cream → White */}
          <WavyDivider fillTop={CREAM} fillBottom={WHITE} />

          {/* Services (white) */}
          <Services data={data.services} accentColor={accentColor} />

          {/* White → Cream */}
          <WavyDividerAlt fillTop={WHITE} fillBottom={CREAM} />

          {/* Process (cream) */}
          <Process data={data.process} accentColor={accentColor} />

          {/* Cream → White */}
          <WavyDivider fillTop={CREAM} fillBottom={WHITE} />

          {/* CaseStudies (white) */}
          <CaseStudies data={data.caseStudies} accentColor={accentColor} />

          {/* White → Cream */}
          <WavyDividerAlt fillTop={WHITE} fillBottom={CREAM} />

          {/* Testimonials (cream) */}
          <Testimonials data={data.testimonials} accentColor={accentColor} />

          {/* Cream → White */}
          <WavyDivider fillTop={CREAM} fillBottom={WHITE} />

          {/* Bio (white) */}
          <Bio data={data.bio} consultant={data.consultant} accentColor={accentColor} heroHeadshot={data.hero.headshot} />

          {/* White → Cream */}
          <WavyDividerAlt fillTop={WHITE} fillBottom={CREAM} />

          {/* FAQ (cream) */}
          <FAQ data={data.faq} accentColor={accentColor} />

          {/* Cream → White */}
          <WavyDivider fillTop={CREAM} fillBottom={WHITE} />

          {/* Contact (white) */}
          <Contact data={data.contact} accentColor={accentColor} />

          {/* White → Cream */}
          <WavyDividerAlt fillTop={WHITE} fillBottom={CREAM} />

          {/* Footer (cream) */}
          <Footer consultant={data.consultant} accentColor={accentColor} />
        </main>
      </SmoothScroll>
    </PreviewContext.Provider>
  );
}
