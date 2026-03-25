"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ProcessData } from "@/lib/consultant-template/types";
import { getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, fadeUp, stagger, usePreviewMode } from "../shared";

interface ProcessProps {
  data: ProcessData;
  accentColor?: string;
}

export function Process({ data, accentColor = "#1a1a1a" }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-neutral-50">
      <div className="max-w-4xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Process")} />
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
          className="text-neutral-500 text-lg mb-16"
        >
          {data.label}
        </motion.p>

        {/* Steps — bold left title, description right */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="space-y-0"
        >
          {data.steps.map((step, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="grid md:grid-cols-[200px_1fr] gap-6 py-8 border-t border-neutral-200"
            >
              <div>
                <span
                  className="text-xs font-bold tracking-widest uppercase"
                  style={{ color: accentColor }}
                >
                  Step {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-2xl font-bold text-neutral-900 mt-1">{step.title}</h3>
                {step.duration && (
                  <span className="inline-block text-xs text-neutral-400 mt-2 font-medium">{step.duration}</span>
                )}
              </div>
              <div className="flex items-start">
                <p className="text-neutral-600 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {(() => {
          const noteMap = { ready: null, inferred: "AI-generated process steps", placeholder: "Placeholder — needs your input" };
          const note = noteMap[data.status];
          return note && showNotes ? (
            <ContentNote status={data.status} title="Process">
              {note}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} />
      </div>
    </section>
  );
}
