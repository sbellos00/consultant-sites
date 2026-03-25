"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { CaseStudiesData } from "@/lib/consultant-template/types";
import { getCaseStudiesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote } from "../shared";

interface CaseStudiesProps {
  data: CaseStudiesData;
  accentColor?: string;
}

export function CaseStudies({ data, accentColor = "#c45d35" }: CaseStudiesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Case Studies")} />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: accentColor }}>
              {data.label}
            </span>
            <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-800">{data.headline}</h2>
        </motion.div>

        <div className="space-y-8">
          {data.caseStudies.map((study, i) => (
            <motion.article
              key={study.client}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.2 }}
              className={`bg-stone-50 rounded-3xl p-8 md:p-12 relative overflow-hidden ${study.isPlaceholder && showNotes ? "border-2 border-dashed border-amber-300" : ""}`}
            >
              {study.isPlaceholder && showNotes && (
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm bg-amber-100 text-amber-700 font-medium">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                    Draft
                  </span>
                </div>
              )}

              <div className="grid lg:grid-cols-12 gap-8">
                <div className="lg:col-span-4">
                  <div className="text-sm text-stone-400 uppercase tracking-wider mb-2">{study.industry}</div>
                  <div className="text-xl font-serif text-stone-800 mb-4">{study.client}</div>
                  <div className="text-sm text-stone-500">{study.year}</div>
                  
                  <motion.div
                    className="mt-8 p-6 rounded-2xl text-center"
                    style={{ backgroundColor: `${accentColor}10` }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="text-4xl font-serif mb-1" style={{ color: accentColor }}>
                      {study.stat.value}
                    </div>
                    <div className="text-sm text-stone-500 uppercase tracking-wider">{study.stat.label}</div>
                  </motion.div>
                </div>

                <div className="lg:col-span-8">
                  <h3 className="text-2xl sm:text-3xl font-serif text-stone-800 mb-8">{study.headline}</h3>
                  
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>
                        Challenge
                      </h4>
                      <p className="text-stone-600 text-sm leading-relaxed">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>
                        Approach
                      </h4>
                      <p className="text-stone-600 text-sm leading-relaxed">{study.approach}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider mb-3" style={{ color: accentColor }}>
                        Outcome
                      </h4>
                      <p className="text-stone-600 text-sm leading-relaxed">{study.outcome}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {(() => {
          const note = getCaseStudiesNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title}>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} />
      </div>
    </section>
  );
}

