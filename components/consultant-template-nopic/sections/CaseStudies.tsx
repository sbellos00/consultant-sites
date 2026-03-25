"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { CaseStudiesData } from "@/lib/consultant-template/types";
import { getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, fadeUp, stagger, usePreviewMode } from "../shared";

interface CaseStudiesProps {
  data: CaseStudiesData;
  accentColor?: string;
}

export function CaseStudies({ data, accentColor = "#1a1a1a" }: CaseStudiesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-neutral-950 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Case Studies")} onDark />
        </div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4"
        >
          {data.headline}
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-neutral-400 text-lg mb-16 max-w-2xl"
        >
          {data.label}
        </motion.p>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-6"
        >
          {data.caseStudies.map((study, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`p-8 rounded-xl border ${
                study.isPlaceholder
                  ? "border-dashed border-neutral-700 bg-neutral-900/50"
                  : "border-neutral-800 bg-neutral-900"
              }`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-medium tracking-widest uppercase text-neutral-500">
                  {study.industry}
                </span>
                {study.year && (
                  <>
                    <span className="text-neutral-700">|</span>
                    <span className="text-xs text-neutral-500">{study.year}</span>
                  </>
                )}
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{study.headline}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed mb-6">{study.challenge}</p>

              {/* Result stat */}
              {study.stat && (
                <div className="pt-6 border-t border-neutral-800">
                  <div className="text-3xl font-bold text-white mb-1">{study.stat.value}</div>
                  <div className="text-xs text-neutral-500 uppercase tracking-widest">{study.stat.label}</div>
                </div>
              )}

              {study.isPlaceholder && showNotes && (
                <p className="text-amber-500/70 text-xs mt-4 font-medium">Placeholder case study</p>
              )}
            </motion.div>
          ))}
        </motion.div>

        {(() => {
          const noteMap = { ready: null, inferred: "AI-generated case studies", placeholder: "Placeholder — needs real case studies" };
          const note = noteMap[data.status];
          return note && showNotes ? (
            <ContentNote status={data.status} title="Case Studies" onDark>
              {note}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} onDark />
      </div>
    </section>
  );
}
