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

export function Testimonials({ data, accentColor = "#FF5722" }: TestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Testimonials")}
            onDark
          />
        </div>

        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-sm font-medium tracking-widest uppercase mb-4 block"
            style={{ color: accentColor }}
          >
            {data.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-3xl md:text-4xl font-medium text-white tracking-tight"
          >
            {data.headline}
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {data.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="bg-zinc-800/50 rounded-2xl p-8 border border-zinc-700/50"
            >
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill={accentColor}
                className="opacity-40 mb-6"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <blockquote className="text-zinc-300 leading-relaxed mb-6">
                "{t.quote}"
              </blockquote>
              <div className="pt-6 border-t border-zinc-700/50">
                <div className="font-medium text-white">{t.author}</div>
                <div className="text-sm text-zinc-500">{t.role}</div>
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
                className="rounded-2xl p-8 border-2 border-dashed border-sky-500/30 bg-sky-500/5 flex flex-col items-center justify-center text-center min-h-[280px]"
              >
                <div className="w-12 h-12 rounded-full border-2 border-dashed border-sky-500/30 flex items-center justify-center mb-4">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-sky-400/60">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </div>
                <p className="text-sky-400/80 font-medium mb-2">Room for more voices</p>
                <p className="text-zinc-500 text-sm max-w-xs">A quote from a leader or client would add powerful third-party validation here.</p>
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
