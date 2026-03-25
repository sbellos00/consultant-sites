"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { TestimonialsData } from "@/lib/consultant-template/types";
import { getTestimonialsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { usePreviewMode, SectionStatus, ContentNote } from "../shared";

interface TestimonialsProps {
  data: TestimonialsData;
  accentColor?: string;
}

export function Testimonials({ data, accentColor = "#c45d35" }: TestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-stone-800">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Testimonials")} onDark />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: accentColor }}>
              {data.label}
            </span>
            <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white">{data.headline}</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {data.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10"
            >
              <div className="text-4xl font-serif mb-4" style={{ color: accentColor }}>
                "
              </div>
              <p className="text-white/80 text-lg leading-relaxed mb-6 font-serif italic">{t.quote}</p>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white font-serif"
                  style={{ backgroundColor: accentColor }}
                >
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="text-white font-medium">{t.author}</div>
                  <div className="text-white/50 text-sm">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Placeholder slots */}
          {showNotes &&
            data.testimonials.length < 4 &&
            Array(Math.min(2, 4 - data.testimonials.length))
              .fill(null)
              .map((_, i) => (
                <motion.div
                  key={`placeholder-${i}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: (data.testimonials.length + i) * 0.15 }}
                  className="rounded-3xl p-8 border-2 border-dashed border-amber-500/30 flex flex-col items-center justify-center text-center min-h-[280px]"
                >
                  <div className="w-12 h-12 rounded-full border-2 border-dashed border-amber-500/30 flex items-center justify-center mb-4">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-amber-400/60">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                  <p className="text-amber-400/80 font-medium mb-2">Room for more</p>
                  <p className="text-white/40 text-sm max-w-xs">A quote from a client would add powerful validation here.</p>
                </motion.div>
              ))}
        </div>

        {(() => {
          const note = getTestimonialsNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title} onDark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
      </div>
    </section>
  );
}

