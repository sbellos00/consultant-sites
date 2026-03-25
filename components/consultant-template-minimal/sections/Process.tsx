"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ProcessData } from "@/lib/consultant-template/types";
import { getProcessNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote } from "../shared";

interface ProcessProps {
  data: ProcessData;
  accentColor?: string;
}

export function Process({ data, accentColor = "#292524" }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-amber-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Process")}
          />
        </div>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="text-sm font-medium tracking-widest uppercase mb-4 block"
              style={{ color: accentColor }}
            >
              {data.label}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="text-3xl md:text-4xl font-medium text-stone-800 tracking-tight"
            >
              {data.headline}
            </motion.h2>
          </div>
        </div>

        {/* Creative timeline layout */}
        <div className="relative">
          {/* Connecting line */}
          <div className="hidden lg:block absolute left-0 right-0 top-12 h-px bg-stone-300/60" />

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {data.steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15 }}
                className="relative"
              >
                {/* Step number circle */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-medium mb-6 relative z-10"
                  style={{ backgroundColor: accentColor }}
                >
                  {step.num}
                </div>

                {/* Card */}
                <div className="bg-stone-500/10 rounded-2xl p-6 border border-stone-300/40 h-full">
                  <h3 className="text-lg font-medium text-stone-800 mb-2">
                    {step.title}
                  </h3>

                  {step.duration && (
                    <span
                      className="inline-block text-xs font-medium px-2 py-1 rounded-full mb-4"
                      style={{
                        backgroundColor: `${accentColor}10`,
                        color: accentColor
                      }}
                    >
                      {step.duration}
                    </span>
                  )}

                  <p className="text-stone-900 text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {step.output && (
                    <div className="pt-4 border-t border-amber-200/40">
                      <span className="text-xs font-medium text-stone-500 uppercase tracking-wider block mb-1">
                        Deliverable
                      </span>
                      <span className="text-sm text-stone-700 font-medium">
                        {step.output}
                      </span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {(() => {
          const note = getProcessNote(data);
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
