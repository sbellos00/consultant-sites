"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { QualifiersData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote } from "../shared";
import { getQualifiersNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface QualifierProps {
  data: QualifiersData;
  accentColor?: string;
}

export function Qualifier({ data, accentColor = "#2E5C55" }: QualifierProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-32 px-6 bg-[#FFFCF8] border-b border-neutral-200">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <SectionStatus
              status={data.status}
              note={getSectionStatusNote(data.status, "Qualifiers")}
            />
            <div className="mt-8 sticky top-32">
              <span className="text-xs font-medium tracking-widest uppercase mb-4 block text-neutral-500">
                {data.label}
              </span>
              <h2 className="text-4xl md:text-5xl font-serif text-neutral-900 mb-8 tracking-tight leading-[1.1] refined-heading">
                {data.headline}
              </h2>
              <p className="text-lg text-neutral-600 leading-relaxed font-sans max-w-md">
                {data.description}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-0">
              {data.items.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-6 py-8 border-t border-neutral-200 group"
                >
                  <div className="mt-1 shrink-0">
                    <div className="w-5 h-5 border border-neutral-300 flex items-center justify-center transition-colors group-hover:border-[#2E5C55]">
                      <svg
                        width="10"
                        height="10"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke={accentColor}
                        strokeWidth="3"
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </div>
                  </div>
                  <p className="text-xl sm:text-2xl font-serif text-neutral-900 leading-snug group-hover:text-[#2E5C55] transition-colors">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>

            {(() => {
              const note = getQualifiersNote(data);
              return note.show ? (
                <ContentNote status={data.status} title={note.title}>
                  {note.message}
                </ContentNote>
              ) : null;
            })()}
            <MetaNote meta={data._meta} status={data.status} />
          </div>
        </div>
      </div>
    </section>
  );
}
