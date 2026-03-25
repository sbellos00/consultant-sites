"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { QualifiersData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, Sparkle, fadeUp, stagger } from "../shared";
import { getQualifiersNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface QualifierProps {
  data: QualifiersData;
  accentColor?: string;
}

export function Qualifier({ data, accentColor = "#A28F7A" }: QualifierProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const secondaryColor = "#E9DCCB";

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-[#FDF8F3] relative overflow-hidden">
      {/* Decorative blob */}
      <div
        className="absolute -bottom-32 -left-32 w-64 h-64 rounded-full opacity-10"
        style={{ backgroundColor: accentColor }}
      />
      <div className="absolute top-20 right-20">
        <Sparkle color={secondaryColor} size={16} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Qualifiers")}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
              style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
            >
              {data.label}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-6 leading-tight">
              {data.headline}
            </h2>
            <p className="text-lg text-stone-600 leading-relaxed">
              {data.description}
            </p>
          </motion.div>

          {/* Right: Checklist */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stagger}
            className="space-y-4"
          >
            {data.items.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-lg shadow-stone-200/30"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                  style={{ backgroundColor: `${accentColor}15` }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="3"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <p className="text-stone-700 text-lg leading-relaxed">{item}</p>
              </motion.div>
            ))}

            {/* CTA hint */}
            <motion.div
              variants={fadeUp}
              className="pt-4"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-base font-semibold transition-all hover:gap-3"
                style={{ color: accentColor }}
              >
                Sound like you? Let's chat
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>

            {(() => {
              const note = getQualifiersNote(data);
              return note.show ? (
                <ContentNote status={data.status} title={note.title}>
                  {note.message}
                </ContentNote>
              ) : null;
            })()}
            <MetaNote meta={data._meta} status={data.status} onDark />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
