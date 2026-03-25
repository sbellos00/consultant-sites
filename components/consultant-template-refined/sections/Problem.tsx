"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PainPointsData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, getIconByKeyword, fadeUp, stagger } from "../shared";
import { getPainPointsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ProblemProps {
  data: PainPointsData;
  accentColor?: string;
}

export function Problem({ data, accentColor = "#2E5C55" }: ProblemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-32 sm:py-40 px-6 bg-[#FFFCF8] border-b border-neutral-200">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Pain Points")}
          />
        </div>

        {/* Header - centered for visual breathing room */}
        <div className="text-center mb-20 sm:mb-24 max-w-3xl mx-auto">
          <span className="text-xs font-medium tracking-widest uppercase mb-6 block text-neutral-500">
            {data.label}
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-neutral-900 mb-8 tracking-tight leading-[1.1] refined-heading">
            {data.headline}
          </h2>
          <p className="text-lg sm:text-xl text-neutral-600 leading-relaxed font-sans">
            {data.description}
          </p>
        </div>

        {/* Pain Points - Card Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="grid md:grid-cols-2 gap-6 sm:gap-8 mb-20"
        >
          {data.painPoints.map((pain, i) => (
            <motion.div
              key={pain.label}
              variants={fadeUp}
              className="group bg-white border border-neutral-200 p-8 sm:p-10 hover:border-neutral-400 transition-colors"
            >
              <div className="flex items-start gap-6">
                <span className="text-neutral-300 text-sm font-mono mt-1 shrink-0">0{i + 1}</span>
                <div>
                  <h3 className="text-xl sm:text-2xl font-serif italic text-neutral-900 mb-4 group-hover:text-[#2E5C55] transition-colors">
                    {pain.label}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed font-sans text-base sm:text-lg">
                    {pain.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote - Full width with emphasis */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="border-t border-neutral-300 pt-16 text-center"
        >
          <blockquote className="text-2xl sm:text-3xl md:text-4xl font-serif text-neutral-900 leading-snug max-w-4xl mx-auto">
            "{data.quote}"
          </blockquote>
        </motion.div>

        {(() => {
          const note = getPainPointsNote(data);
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
