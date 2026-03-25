"use client";

import { useState, useEffect } from "react";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";
import { PreviewContext, PreviewBanner, SmoothScroll, NopicBanner } from "./shared";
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

interface ConsultantTemplateNopicProps {
  data: ConsultantTemplateData;
  showPreloader?: boolean;
}

export function ConsultantTemplateNopic({ data, showPreloader = true }: ConsultantTemplateNopicProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [, setPreloaderComplete] = useState(!showPreloader);

  const accentColor = data.theme.accentColor || "#1a1a1a";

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
        <main
          className="nopic-template min-h-screen bg-white text-neutral-900"
          style={{ fontFamily: 'var(--font-sans, "Inter"), system-ui, sans-serif' }}
        >
          <PreviewBanner showNotes={showNotes} setShowNotes={setShowNotes} />
          <NopicBanner showNotes={showNotes} />
          <Navigation consultant={data.consultant} hero={data.hero} accentColor={accentColor} />
          <Hero consultant={data.consultant} hero={data.hero} accentColor={accentColor} />
          <Problem data={data.painPoints} accentColor={accentColor} />
          <Qualifier data={data.qualifiers} accentColor={accentColor} />
          <Services data={data.services} accentColor={accentColor} />
          <Process data={data.process} accentColor={accentColor} />
          <CaseStudies data={data.caseStudies} accentColor={accentColor} />
          <Testimonials data={data.testimonials} accentColor={accentColor} />
          <Bio data={data.bio} consultant={data.consultant} accentColor={accentColor} />
          <FAQ data={data.faq} accentColor={accentColor} />
          <Contact data={data.contact} accentColor={accentColor} />
          <Footer consultant={data.consultant} accentColor={accentColor} />
        </main>
      </SmoothScroll>
    </PreviewContext.Provider>
  );
}
