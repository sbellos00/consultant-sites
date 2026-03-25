"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { TestimonialsData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, usePreviewMode } from "../shared";
import { getTestimonialsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface TestimonialsProps {
  data: TestimonialsData;
  accentColor?: string;
}

export function Testimonials({ data, accentColor = "#2E5C55" }: TestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-32 px-6 bg-[#FFFCF8] border-b border-neutral-200">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Testimonials")}
          />
        </div>

        <div className="mb-16">
          <span className="text-xs font-medium tracking-widest uppercase mb-4 block text-neutral-500">
            {data.label}
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-16 lg:gap-24">
          {data.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="relative"
            >
              <span className="absolute -top-8 -left-4 text-8xl font-serif text-neutral-100 select-none">"</span>
              <blockquote className="text-2xl sm:text-3xl font-serif text-neutral-900 leading-tight mb-8 relative z-10">
                {t.quote}
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-px bg-neutral-300" />
                <div>
                  <div className="font-medium text-neutral-900 uppercase tracking-wide text-sm">{t.author}</div>
                  <div className="text-xs text-neutral-500 font-mono">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Placeholder cards for additional testimonials */}
          {showNotes &&
            data.testimonials.length < 4 &&
            [1, 2].slice(0, 4 - data.testimonials.length).map((_, i) => (
              <motion.div
                key={`placeholder-${i}`}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: (i + data.testimonials.length) * 0.15 }}
                className="border-2 border-dashed border-sky-400/40 bg-sky-50/50 flex flex-col items-center justify-center text-center p-12 min-h-[240px]"
              >
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-sky-400/40 flex items-center justify-center mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-sky-500/60">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </div>
                <p className="text-sky-600/80 font-medium mb-2 font-serif">Room for more voices</p>
                <p className="text-neutral-500 text-sm max-w-xs">A quote from a leader or client would add powerful third-party validation here.</p>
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
