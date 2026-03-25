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

export function Qualifier({ data, accentColor = "#18181b" }: QualifierProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Qualifiers")}
            onDark
          />
        </div>

        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
          >
            <span
              className="text-sm font-medium tracking-widest uppercase mb-4 block"
              style={{ color: accentColor }}
            >
              {data.label}
            </span>
            <h2 className="text-3xl md:text-4xl font-medium text-white mb-6 tracking-tight">
              {data.headline}
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-12">
              {data.description}
            </p>
          </motion.div>

          <div className="space-y-4">
            {data.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 py-4 border-b border-zinc-800 last:border-0"
              >
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: `${accentColor}20` }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="2.5"
                  >
                    <path d="M5 12l5 5L20 7" />
                  </svg>
                </div>
                <p className="text-zinc-300 leading-relaxed">{item}</p>
              </motion.div>
            ))}
          </div>

          {(() => {
            const note = getQualifiersNote(data);
            return note.show ? (
              <ContentNote status={data.status} title={note.title} onDark>
                {note.message}
              </ContentNote>
            ) : null;
          })()}
          <MetaNote meta={data._meta} status={data.status} onDark />
        </div>
      </div>
    </section>
  );
}
