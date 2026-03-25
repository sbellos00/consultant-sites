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

export function Process({ data, accentColor = "#FF5722" }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Process")}
            onDark
          />
        </div>

        <div className="mb-16">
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
            className="text-3xl md:text-4xl font-medium text-white tracking-tight"
          >
            {data.headline}
          </motion.h2>
        </div>

        <div className="space-y-0">
          {data.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="grid md:grid-cols-12 gap-6 py-8 border-b border-zinc-800 last:border-0"
            >
              <div className="md:col-span-1">
                <span 
                  className="text-sm font-medium"
                  style={{ color: accentColor }}
                >
                  {step.num}
                </span>
              </div>
              <div className="md:col-span-3">
                <h3 className="text-xl font-medium text-white">{step.title}</h3>
                {step.duration && (
                  <span className="text-sm text-zinc-500 mt-1 block">{step.duration}</span>
                )}
              </div>
              <div className="md:col-span-6">
                <p className="text-zinc-400 leading-relaxed">{step.description}</p>
              </div>
              <div className="md:col-span-2 text-right">
                {step.output && (
                  <span 
                    className="inline-block px-3 py-1 text-xs font-medium rounded-full"
                    style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
                  >
                    {step.output}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {(() => {
          const note = getProcessNote(data);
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
