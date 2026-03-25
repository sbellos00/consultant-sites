"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PainPointsData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, ScrollReveal, getIconByKeyword, appleSlow } from "../shared";
import { getPainPointsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ProblemProps {
  data: PainPointsData;
  accentColor?: string;
}

export function Problem({ data, accentColor = "#0071e3" }: ProblemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  // Show 3 or 6 pain points - never 4 or 5
  // 1-3: show all, 4-5: show 3, 6+: show 6
  const getDisplayCount = (count: number) => {
    if (count <= 3) return count;
    if (count <= 5) return 3;
    return 6;
  };

  const displayCount = getDisplayCount(data.painPoints.length);
  const displayedPainPoints = data.painPoints.slice(0, displayCount);

  return (
    <section ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-white">
      <div className="max-w-[1200px] mx-auto">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Pain points")}
          />
        </div>

        {/* Section header - Apple centered style */}
        <div className="text-center mb-20 sm:mb-28">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={appleSlow}
            className="text-[12px] font-semibold tracking-[0.1em] text-[#6e6e73] uppercase mb-6"
          >
            {data.label}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.1 }}
            className="text-[clamp(40px,6vw,80px)] font-bold text-[#1d1d1f] leading-[1.05] tracking-[-0.03em] mb-8"
          >
            {data.headline}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.2 }}
            className="text-[19px] sm:text-[21px] text-[#86868b] max-w-[680px] mx-auto leading-[1.5] tracking-[-0.01em]"
          >
            {data.description}
          </motion.p>
        </div>

        {/* Bento grid - Apple style */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {displayedPainPoints.map((pain, i) => (
            <ScrollReveal key={pain.label} delay={i * 0.1}>
              <div className="group bg-[#f5f5f7] rounded-[28px] p-8 sm:p-10 h-full transition-all duration-500 hover:bg-white hover:shadow-xl hover:scale-[1.02]">
                <div className="text-[#1d1d1f] mb-6 opacity-100 transition-opacity">
                  {getIconByKeyword(pain.iconKeyword)}
                </div>
                <h3 className="text-[28px] sm:text-[32px] font-bold text-[#1d1d1f] leading-[1.1] tracking-[-0.02em] mb-4">
                  {pain.label}
                </h3>
                <p className="text-[19px] text-[#86868b] leading-[1.5] tracking-[-0.01em]">
                  {pain.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bridge - pivot from pain to possibility */}
        {data.bridge && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.4 }}
            className="mt-16 sm:mt-20 text-center"
          >
            <p
              className="text-[21px] sm:text-[24px] font-medium leading-[1.4] tracking-[-0.01em] max-w-[600px] mx-auto"
              style={{ color: accentColor }}
            >
              {data.bridge}
            </p>
          </motion.div>
        )}

        {/* Quote - Apple editorial style */}
        {data.quote && (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.5 }}
            className="mt-16 sm:mt-20 text-center"
          >
            <blockquote className="text-[28px] sm:text-[40px] font-semibold text-[#1d1d1f] leading-[1.2] tracking-[-0.02em] max-w-[900px] mx-auto">
              "{data.quote}"
            </blockquote>
          </motion.div>
        )}

        {(() => {
          const note = getPainPointsNote(data);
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

