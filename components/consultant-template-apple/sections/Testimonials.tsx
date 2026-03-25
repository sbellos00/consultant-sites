"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { TestimonialsData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote, appleSlow } from "../shared";
import { getTestimonialsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface TestimonialsProps {
  data: TestimonialsData;
  accentColor?: string;
}

export function Testimonials({ data, accentColor = "#0071e3" }: TestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-[#f5f5f7]">
      <div className="max-w-[1200px] mx-auto">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Testimonials")}
          />
        </div>

        {/* Section header */}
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
            className="text-[clamp(40px,6vw,80px)] font-bold text-[#1d1d1f] leading-[1.05] tracking-[-0.03em]"
          >
            {data.headline}
          </motion.h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {data.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...appleSlow, delay: i * 0.15 }}
              className="bg-white rounded-[28px] p-8 sm:p-10"
            >
              {/* Quote mark */}
              <div className="text-[64px] text-[#1d1d1f] leading-none font-serif mb-4 opacity-20">
                "
              </div>
              
              <blockquote className="text-[19px] sm:text-[21px] text-[#1d1d1f] leading-[1.5] tracking-[-0.01em] mb-8">
                {t.quote}
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#1d1d1f] to-[#3d3d3f] flex items-center justify-center text-white font-semibold text-[17px]">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="text-[17px] font-semibold text-[#1d1d1f]">{t.author}</div>
                  <div className="text-[14px] text-[#86868b]">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Placeholder cards */}
          {showNotes &&
            data.testimonials.length < 4 &&
            Array(Math.min(2, 4 - data.testimonials.length))
              .fill(0)
              .map((_, i) => (
                <motion.div
                  key={`placeholder-${i}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ ...appleSlow, delay: (data.testimonials.length + i) * 0.15 }}
                  className="rounded-[28px] p-8 sm:p-10 border border-dashed border-[#d2d2d7] bg-transparent flex flex-col items-center justify-center text-center min-h-[280px]"
                >
                  <div className="w-14 h-14 rounded-full border border-dashed border-[#d2d2d7] flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-[#86868b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <p className="text-[17px] font-medium text-[#1d1d1f] mb-2">Room for more</p>
                  <p className="text-[15px] text-[#86868b] max-w-[220px]">
                    Client quotes add powerful third-party validation.
                  </p>
                </motion.div>
              ))}
        </div>

        {(() => {
          const note = getTestimonialsNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title}>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
      </div>
    </section>
  );
}
