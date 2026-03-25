"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PainPointsData } from "@/lib/consultant-template/types";
import { getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, fadeUp, stagger, usePreviewMode } from "../shared";

interface ProblemProps {
  data: PainPointsData;
  accentColor?: string;
}

export function Problem({ data, accentColor = "#1a1a1a" }: ProblemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Pain Points")} />
        </div>

        <div className="max-w-3xl mb-16">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-neutral-900 tracking-tight mb-6"
          >
            {data.headline}
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-neutral-500 text-lg leading-relaxed"
          >
            {data.description}
          </motion.p>
        </div>

        {/* Pain points grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 gap-6"
        >
          {data.painPoints.map((point, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="p-6 rounded-xl bg-neutral-50 border border-neutral-200"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 text-white"
                style={{ backgroundColor: accentColor }}
              >
                <span className="text-sm font-bold">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">{point.label}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{point.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote */}
        {data.quote && (
          <motion.blockquote
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mt-16 pl-6 border-l-4 border-neutral-900"
          >
            <p className="text-xl text-neutral-700 italic leading-relaxed">{data.quote}</p>
          </motion.blockquote>
        )}

        {(() => {
          const noteMap = { ready: null, inferred: "AI-generated from LinkedIn profile", placeholder: "Placeholder content — needs your input" };
          const note = noteMap[data.status];
          return note && showNotes ? (
            <ContentNote status={data.status} title="Pain Points">
              {note}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} />
      </div>
    </section>
  );
}
