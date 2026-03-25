"use client";

import { useState, useEffect } from "react";
import type { ConsultantTemplateData } from "@/lib/consultant-template/types";
import { PreviewContext, PreviewBanner, SmoothScroll, GradientDivider } from "./shared";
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

interface ConsultantTemplatePlayfulProps {
  data: ConsultantTemplateData;
  showPreloader?: boolean;
}

export function ConsultantTemplatePlayful({ data, showPreloader = true }: ConsultantTemplatePlayfulProps) {
  const [showNotes, setShowNotes] = useState(false);
  const [, setPreloaderComplete] = useState(!showPreloader);

  // Use theme accent color or default to a playful purple
  const accentColor = data.theme.accentColor || "#7c3aed";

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
        <main className="playful-template min-h-screen bg-zinc-950 text-white">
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
