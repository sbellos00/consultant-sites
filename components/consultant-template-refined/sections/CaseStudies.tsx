"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { CaseStudiesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, usePreviewMode } from "../shared";
import { getCaseStudiesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface CaseStudiesProps {
  data: CaseStudiesData;
  accentColor?: string;
}

export function CaseStudies({ data, accentColor = "#2E5C55" }: CaseStudiesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-32 px-6 bg-neutral-900 text-[#FFFCF8]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Case Studies")}
            onDark
          />
        </div>

        <div className="mb-24 flex flex-col md:flex-row justify-between items-end border-b border-neutral-800 pb-8">
          <div>
            <span className="text-xs font-medium tracking-widest uppercase mb-4 block text-neutral-500">
              {data.label}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-[#FFFCF8] refined-heading">
              {data.headline}
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
          {data.caseStudies.map((cs, i) => (
            <motion.div
              key={cs.client}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className={`group relative ${cs.isPlaceholder && showNotes ? "ring-1 ring-dashed ring-sky-500/30 rounded-lg p-4 -m-4" : ""}`}
            >
              {cs.isPlaceholder && showNotes && (
                <div className="absolute top-2 right-2 z-10">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-sky-500/20 text-sky-300 border border-sky-500/40 font-medium">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                    Draft
                  </span>
                </div>
              )}

              <div className="aspect-[4/3] bg-neutral-800 mb-8 overflow-hidden relative">
                {/* Placeholder for case study image */}
                <div className="absolute inset-0 bg-neutral-800 group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 flex items-center justify-center opacity-20 text-9xl font-serif italic text-neutral-700 select-none">
                  {i + 1}
                </div>
              </div>

              <div className="flex items-baseline justify-between mb-4 border-b border-neutral-800 pb-4">
                <h3 className="text-2xl font-serif italic text-[#FFFCF8]">{cs.client}</h3>
                <span className="text-xs font-mono text-neutral-500">{cs.year}</span>
              </div>

              <p className="text-xl text-neutral-400 mb-6 leading-relaxed font-sans">
                {cs.headline}
              </p>

              <div className="grid grid-cols-2 gap-8">
                <div>
                  <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider block mb-2">Challenge</span>
                  <p className="text-neutral-400 text-sm leading-relaxed">{cs.challenge}</p>
                </div>
                <div>
                  <span className="text-xs font-medium text-neutral-500 uppercase tracking-wider block mb-2">Outcome</span>
                  <p className="text-neutral-400 text-sm leading-relaxed">{cs.outcome}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {(() => {
          const note = getCaseStudiesNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title} onDark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} onDark />
      </div>
    </section>
  );
}
