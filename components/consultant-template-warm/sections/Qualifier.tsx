"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { QualifiersData } from "@/lib/consultant-template/types";
import { getQualifiersNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote } from "../shared";

interface QualifierProps {
  data: QualifiersData;
  accentColor?: string;
}

export function Qualifier({ data, accentColor = "#c45d35" }: QualifierProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-[#faf7f2]">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Qualifiers")}
          />
        </div>

        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: accentColor }}>
              {data.label}
            </span>
            <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-800 mb-6"
          >
            {data.headline}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-stone-600 text-lg max-w-2xl mx-auto"
          >
            {data.description}
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {data.items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 + 0.3 }}
              className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-stone-100"
            >
              <div className="flex items-start gap-4">
                <motion.div
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: accentColor }}
                  whileHover={{ scale: 1.1 }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </motion.div>
                <p className="text-stone-700 leading-relaxed">{item}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-stone-500">
            Sound like you?{" "}
            <a href="#contact" className="font-medium transition-colors hover:underline" style={{ color: accentColor }}>
              Let's talk →
            </a>
          </p>
        </motion.div>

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
    </section>
  );
}

