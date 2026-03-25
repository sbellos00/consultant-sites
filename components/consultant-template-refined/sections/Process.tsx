"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ProcessData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote } from "../shared";
import { getProcessNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ProcessProps {
  data: ProcessData;
  accentColor?: string;
}

export function Process({ data, accentColor = "#2E5C55" }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-32 px-6 bg-[#FFFCF8] border-b border-neutral-200">
      <div className="max-w-6xl mx-auto">
        <div className="mb-24 text-center max-w-3xl mx-auto">
          <span className="text-xs font-medium tracking-widest uppercase mb-4 block text-neutral-500">
            {data.label}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 refined-heading">
            {data.headline}
          </h2>
        </div>

        <div className="space-y-0 border-t border-neutral-900">
          {data.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="grid md:grid-cols-12 gap-8 py-12 border-b border-neutral-200 group hover:bg-neutral-50 transition-colors px-4 -mx-4"
            >
              <div className="md:col-span-2">
                <span 
                  className="text-5xl font-serif italic text-neutral-300 group-hover:text-[#2E5C55] transition-colors"
                >
                  {step.num}
                </span>
              </div>
              <div className="md:col-span-4">
                <h3 className="text-2xl font-medium text-neutral-900 mb-2">{step.title}</h3>
                {step.duration && (
                  <span className="text-xs font-mono text-neutral-500 uppercase tracking-wide">{step.duration}</span>
                )}
              </div>
              <div className="md:col-span-6 flex flex-col justify-between">
                <p className="text-neutral-600 leading-relaxed font-sans mb-4 text-lg">{step.description}</p>
                {step.output && (
                  <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#2E5C55]">
                    <span className="w-2 h-2 bg-[#2E5C55] rounded-full" />
                    Output: {step.output}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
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
