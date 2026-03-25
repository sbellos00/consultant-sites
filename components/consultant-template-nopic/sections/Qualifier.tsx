"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { QualifiersData } from "@/lib/consultant-template/types";
import { getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, fadeUp, stagger, usePreviewMode } from "../shared";

interface QualifierProps {
  data: QualifiersData;
  accentColor?: string;
}

export function Qualifier({ data, accentColor = "#1a1a1a" }: QualifierProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-neutral-50">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Qualifiers")} />
        </div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight mb-4"
        >
          {data.headline}
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-neutral-500 text-lg leading-relaxed mb-12"
        >
          {data.description}
        </motion.p>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-4"
        >
          {data.items.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="flex items-start gap-4 p-5 bg-white rounded-xl border border-neutral-200"
            >
              <div
                className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                style={{ backgroundColor: accentColor }}
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </div>
              <div>
                <span className="font-semibold text-neutral-900">{item}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {(() => {
          const noteMap = { ready: null, inferred: "AI-generated qualifiers", placeholder: "Placeholder — needs your input" };
          const note = noteMap[data.status];
          return note && showNotes ? (
            <ContentNote status={data.status} title="Qualifiers">
              {note}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} />
      </div>
    </section>
  );
}
