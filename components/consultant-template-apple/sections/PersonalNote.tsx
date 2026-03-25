"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PersonalNoteData } from "@/lib/consultant-template/types";
import { SectionStatus, appleSlow } from "../shared";

interface PersonalNoteProps {
  data: PersonalNoteData;
  accentColor?: string;
}

export function PersonalNote({ data, accentColor = "#0071e3" }: PersonalNoteProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-white">
      <div className="max-w-[800px] mx-auto">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={data.status === "inferred" ? "Based on your LinkedIn About" : ""}
          />
        </div>

        {/* Section header */}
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
          className="text-[32px] sm:text-[40px] font-bold text-[#1d1d1f] leading-[1.1] tracking-[-0.02em] mb-12"
        >
          {data.headline}
        </motion.h2>

        {/* Paragraphs */}
        <div className="space-y-6">
          {data.paragraphs.map((paragraph, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...appleSlow, delay: 0.2 + i * 0.1 }}
              className="text-[19px] sm:text-[21px] text-[#424245] leading-[1.6] tracking-[-0.01em]"
            >
              {paragraph}
            </motion.p>
          ))}
        </div>

        {/* Signature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...appleSlow, delay: 0.5 }}
          className="mt-12 pt-8 border-t border-[#d2d2d7]"
        >
          <p
            className="text-[24px] font-medium italic"
            style={{ color: accentColor }}
          >
            — {data.signature}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
