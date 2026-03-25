"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { QualifiersData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, appleSlow } from "../shared";
import { getQualifiersNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface QualifierProps {
  data: QualifiersData;
  accentColor?: string;
}

export function Qualifier({ data, accentColor = "#0071e3" }: QualifierProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-black">
      <div className="max-w-[1200px] mx-auto">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Qualifiers")}
            dark
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          {/* Left: Header - Sticky on desktop */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={appleSlow}
            className="lg:sticky lg:top-32"
          >
            <p className="text-[12px] font-semibold tracking-[0.1em] text-[#86868b] uppercase mb-6">
              {data.label}
            </p>
            <h2 className="text-[clamp(36px,5vw,64px)] font-bold text-white leading-[1.05] tracking-[-0.03em] mb-8">
              {data.headline}
            </h2>
            <p className="text-[19px] sm:text-[21px] text-[#a1a1a6] leading-[1.5] tracking-[-0.01em]">
              {data.description}
            </p>
          </motion.div>

          {/* Right: Checklist */}
          <div className="space-y-0">
            {data.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ ...appleSlow, delay: i * 0.1 + 0.2 }}
                className={`flex items-start gap-5 py-8 ${
                  i !== data.items.length - 1 ? "border-b border-white/10" : ""
                }`}
              >
                {/* Checkbox - Apple style */}
                <div className="shrink-0 mt-1">
                  <motion.div
                    className="w-7 h-7 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: accentColor }}
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ ...appleSlow, delay: i * 0.1 + 0.4 }}
                  >
                    <svg
                      className="w-4 h-4 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                </div>

                {/* Text */}
                <p className="text-[19px] text-[#f5f5f7] leading-[1.5] tracking-[-0.01em]">
                  {item}
                </p>
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ ...appleSlow, delay: 0.8 }}
              className="pt-10"
            >
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-[17px] font-normal hover:underline transition-all"
                style={{ color: accentColor }}
              >
                Sound like you? Let's talk
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          </div>
        </div>

        {(() => {
          const note = getQualifiersNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title} dark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}

        <MetaNote meta={data._meta} status={data.status} dark />
      </div>
    </section>
  );
}
