"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { CaseStudiesData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote, appleSlow } from "../shared";
import { getCaseStudiesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface CaseStudiesProps {
  data: CaseStudiesData;
  accentColor?: string;
}

export function CaseStudies({ data, accentColor = "#0071e3" }: CaseStudiesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="work" ref={ref} className="py-32 sm:py-40 bg-black">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-24">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Case studies")}
            dark
          />
        </div>

        {/* Section header */}
        <div className="text-center mb-20 sm:mb-28">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={appleSlow}
            className="text-[12px] font-semibold tracking-[0.1em] text-[#86868b] uppercase mb-6"
          >
            {data.label}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.1 }}
            className="text-[clamp(40px,6vw,80px)] font-bold text-white leading-[1.05] tracking-[-0.03em]"
          >
            {data.headline}
          </motion.h2>
        </div>
      </div>

      {/* Case studies - Full width cards */}
      <div className="space-y-4">
        {data.caseStudies.map((study, i) => (
          <motion.article
            key={study.client}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ ...appleSlow, delay: i * 0.2 }}
            className={`relative bg-[#161617] ${
              study.isPlaceholder && showNotes ? "ring-2 ring-sky-500/50 ring-inset" : ""
            }`}
          >
            {study.isPlaceholder && showNotes && (
              <div className="absolute top-6 right-6 z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[12px] bg-sky-500/20 text-sky-400 font-medium">
                  Draft
                </span>
              </div>
            )}

            <div className="max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-24 py-16 sm:py-24 lg:py-32">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
                {/* Left: Client info */}
                <div className="lg:col-span-3">
                  <div className="text-[12px] font-semibold tracking-[0.1em] text-[#86868b] uppercase mb-2">
                    {study.industry}
                  </div>
                  <div className="text-[24px] sm:text-[28px] font-semibold text-white tracking-[-0.02em] mb-2">
                    {study.client}
                  </div>
                  <div className="text-[14px] text-[#86868b]">{study.year}</div>
                </div>

                {/* Right: Content */}
                <div className="lg:col-span-9">
                  <h3 className="text-[28px] sm:text-[36px] lg:text-[48px] font-bold text-white leading-[1.1] tracking-[-0.02em] mb-10">
                    {study.headline}
                  </h3>

                  <div className="grid sm:grid-cols-3 gap-8 mb-12">
                    {[
                      { label: "Challenge", content: study.challenge },
                      { label: "Approach", content: study.approach },
                      { label: "Outcome", content: study.outcome },
                    ].map((item) => (
                      <div key={item.label}>
                        <h4 className="text-[12px] font-semibold tracking-[0.1em] uppercase mb-4" style={{ color: accentColor }}>
                          {item.label}
                        </h4>
                        <p className="text-[17px] text-[#a1a1a6] leading-[1.5]">{item.content}</p>
                      </div>
                    ))}
                  </div>

                  {/* Key stat - Apple massive number style */}
                  <div className="pt-8 border-t border-white/10">
                    <div className="text-[64px] sm:text-[80px] lg:text-[96px] font-bold text-white leading-none tracking-[-0.03em]">
                      {study.stat.value}
                    </div>
                    <div className="text-[14px] font-semibold tracking-[0.1em] text-[#86868b] uppercase mt-2">
                      {study.stat.label}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-24 mt-8">
        {(() => {
          const note = getCaseStudiesNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title} dark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}

        <MetaNote meta={data._meta} status={data.status} dark />
      </div>
    </section>
  );
}
