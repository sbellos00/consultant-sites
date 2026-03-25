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

interface ConsultantTemplateProps {
  data: ConsultantTemplateData;
  showPreloader?: boolean;
}

export function ConsultantTemplate({ data, showPreloader = true }: ConsultantTemplateProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [preloaderComplete, setPreloaderComplete] = useState(!showPreloader);

  // Handle escape key for popover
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
        <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-indigo-500 selection:text-white">
          <PreviewBanner
            showNotes={showNotes}
            setShowNotes={setShowNotes}
            accentColor={data.theme.accentColor}
          />
          <Navigation consultant={data.consultant} />
          <Hero consultant={data.consultant} hero={data.hero} />
          <Problem data={data.painPoints} />
          <Qualifier data={data.qualifiers} />
          <Services data={data.services} />
          <Process data={data.process} />
          <CaseStudies data={data.caseStudies} />
          <Testimonials data={data.testimonials} />
          <Bio data={data.bio} consultant={data.consultant} heroHeadshot={data.hero.headshot} />
          <FAQ data={data.faq} />
          <Contact data={data.contact} />
          <Footer consultant={data.consultant} />
        </main>
      </SmoothScroll>
    </PreviewContext.Provider>
  );
}

