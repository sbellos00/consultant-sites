"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { CaseStudiesData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote, brutalSlow, SectionIndex } from "../shared";
import { getCaseStudiesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface CaseStudiesProps {
  data: CaseStudiesData;
}

export function CaseStudies({ data }: CaseStudiesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="work" ref={ref} className="py-20 sm:py-32 lg:py-40 bg-black">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Case Studies")}
            dark
          />
        </div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={brutalSlow}
          className="mb-12 sm:mb-20 lg:mb-28"
        >
          <div className="flex items-center gap-4 mb-6">
            <SectionIndex index="05" dark />
            <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-white/50">
              {data.label}
            </span>
          </div>
          <h2 className="text-[clamp(28px,6vw,80px)] font-bold text-white leading-[0.95] tracking-[-0.03em] max-w-[900px]">
            {data.headline}
          </h2>
        </motion.div>
      </div>

      {/* Case studies - Full width stacked */}
      <div className="space-y-1">
        {data.caseStudies.map((study, i) => (
          <motion.article
            key={study.client}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ ...brutalSlow, delay: i * 0.2 }}
            className={`relative bg-white text-black ${
              study.isPlaceholder && showNotes ? "ring-2 ring-inset ring-cyan-500" : ""
            }`}
          >
            {study.isPlaceholder && showNotes && (
              <div className="absolute top-6 right-6 z-10">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider bg-cyan-500 text-white">
                  Draft
                </span>
              </div>
            )}

            <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
                {/* Left: Client info */}
                <div className="lg:col-span-3">
                  <div className="lg:sticky lg:top-32">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-black/40 block mb-4">
                      {study.industry}
                    </span>
                    <h3 className="text-[28px] sm:text-[36px] font-bold text-black tracking-tight leading-[1.1] mb-2">
                      {study.client}
                    </h3>
                    <span className="font-mono text-[13px] text-black/40">
                      {study.year}
                    </span>
                  </div>
                </div>

                {/* Right: Content */}
                <div className="lg:col-span-9">
                  <h4 className="text-[24px] sm:text-[32px] lg:text-[40px] font-bold text-black leading-[1.15] tracking-tight mb-12 max-w-[700px]">
                    {study.headline}
                  </h4>

                  {/* Challenge/Approach/Outcome grid */}
                  <div className="grid sm:grid-cols-3 gap-8 mb-16">
                    {[
                      { label: "Challenge", content: study.challenge },
                      { label: "Approach", content: study.approach },
                      { label: "Outcome", content: study.outcome },
                    ].map((item, idx) => (
                      <div key={item.label}>
                        <h5 className="font-mono text-[11px] uppercase tracking-wider text-black/40 mb-4 flex items-center gap-2">
                          <span className="text-black/20">{String(idx + 1).padStart(2, '0')}</span>
                          {item.label}
                        </h5>
                        <p className="text-[16px] text-black/70 leading-[1.6]">{item.content}</p>
                      </div>
                    ))}
                  </div>

                  {/* Key stat - Massive brutalist number */}
                  <div className="border-t-2 border-black pt-8">
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-[56px] sm:text-[80px] lg:text-[120px] font-bold text-black leading-none tracking-[-0.04em]">
                          {study.stat.value}
                        </div>
                        <div className="font-mono text-[11px] uppercase tracking-wider text-black/50 mt-2">
                          {study.stat.label}
                        </div>
                      </div>
                      <span className="font-mono text-[64px] sm:text-[80px] font-bold text-black/10 leading-none">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 mt-8">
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


