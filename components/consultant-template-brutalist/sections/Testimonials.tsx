"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { TestimonialsData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote, brutalSlow, SectionIndex } from "../shared";
import { getTestimonialsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface TestimonialsProps {
  data: TestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-20 sm:py-32 lg:py-40 bg-[#FAFAFA]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Testimonials")}
          />
        </div>

        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-12 sm:mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={brutalSlow}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-4 mb-6">
              <SectionIndex index="06" />
              <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-black/50">
                {data.label}
              </span>
            </div>
            <h2 className="text-[clamp(28px,6vw,80px)] font-bold text-black leading-[0.95] tracking-[-0.03em]">
              {data.headline}
            </h2>
          </motion.div>
        </div>

        {/* Testimonials - Editorial stacked layout */}
        <div className="space-y-1 bg-black">
          {data.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...brutalSlow, delay: i * 0.15 }}
              className="bg-white p-8 sm:p-12 lg:p-16"
            >
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
                {/* Quote number */}
                <div className="lg:col-span-2">
                  <span className="font-mono text-[64px] sm:text-[80px] font-bold text-black/10 leading-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Content */}
                <div className="lg:col-span-10">
                  <blockquote className="text-[20px] sm:text-[24px] lg:text-[32px] font-bold text-black leading-[1.3] tracking-tight mb-10 max-w-[800px]">
                    "{t.quote}"
                  </blockquote>

                  {/* Author */}
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 border-2 border-black flex items-center justify-center text-black font-bold text-[17px]">
                      {t.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-black">{t.author}</div>
                      <div className="font-mono text-[12px] text-black/50 uppercase tracking-wider">{t.role}</div>
                    </div>
                  </div>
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
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ ...brutalSlow, delay: (data.testimonials.length + i) * 0.15 }}
                  className="bg-white border-2 border-dashed border-black/20 p-8 sm:p-12 lg:p-16 flex items-center justify-center min-h-[200px]"
                >
                  <div className="text-center">
                    <div className="w-14 h-14 border-2 border-dashed border-black/20 flex items-center justify-center mx-auto mb-4">
                      <svg className="w-6 h-6 text-black/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                    <p className="font-mono text-[13px] uppercase tracking-wider text-black/40 mb-2">Room for more</p>
                    <p className="text-[14px] text-black/40 max-w-[240px]">
                      Client quotes add powerful third-party validation.
                    </p>
                  </div>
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


