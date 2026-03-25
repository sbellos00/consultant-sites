"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { TestimonialsData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote } from "../shared";

interface TestimonialsProps {
  data: TestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={data.status === "inferred" ? "Great start - client quotes would add even more impact" : ""} />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="mb-10 sm:mb-16 md:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6"
        >
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 sm:mb-4 block uppercase">{data.label}</span>
            <h2 className="text-2xl sm:text-4xl md:text-6xl font-serif text-white">{data.headline}</h2>
          </div>
        </motion.div>

        {/* Mobile: Clean quote layout */}
        <div className="sm:hidden space-y-8">
          {data.testimonials.map((t, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1 }} className="relative">
              <div className="absolute -top-2 -left-1 text-indigo-500/20 text-5xl font-serif leading-none">"</div>
              <div className="pl-6">
                <p className="text-base text-neutral-300 leading-relaxed mb-4 font-serif italic">{t.quote}</p>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-indigo-500/40 rounded-full" />
                  <div>
                    <div className="text-white font-medium text-sm">{t.author}</div>
                    <div className="text-sm text-neutral-400 uppercase tracking-wider">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Desktop: Card grid */}
        <div className="hidden sm:grid sm:grid-cols-2 gap-6 md:gap-8">
          {data.testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="p-6 md:p-8 lg:p-10 border border-white/10 bg-white/5 cursor-default group relative overflow-hidden"
              whileHover={{ borderColor: "rgba(5, 150, 105, 0.3)", transition: { duration: 0.3 } }}
            >
              <p className="text-lg md:text-xl text-neutral-300 leading-relaxed mb-6 md:mb-8 font-serif italic relative z-10 group-hover:text-white transition-colors">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <motion.div
                  className="w-10 h-10 bg-neutral-800 rounded-full flex items-center justify-center text-sm font-serif text-white group-hover:bg-indigo-500/20 transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  {t.author.charAt(0)}
                </motion.div>
                <div>
                  <div className="text-white font-medium">{t.author}</div>
                  <div className="text-sm text-neutral-400 uppercase tracking-wider group-hover:text-indigo-400/70 transition-colors">{t.role}</div>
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
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: (i + data.testimonials.length) * 0.1 }}
                className="p-5 sm:p-6 md:p-8 lg:p-10 border border-dashed border-sky-500/30 bg-sky-500/5 flex flex-col items-center justify-center text-center min-h-[200px] sm:min-h-[280px]"
              >
                <div className="w-10 sm:w-12 h-10 sm:h-12 rounded-full border-2 border-dashed border-sky-500/30 flex items-center justify-center mb-3 sm:mb-4">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-sky-400/60 sm:w-6 sm:h-6">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </div>
                <p className="text-sky-400/80 font-medium mb-1 sm:mb-2 text-sm sm:text-base">Room for more voices</p>
                <p className="text-neutral-500 text-xs sm:text-sm max-w-xs">A quote from a leader or client would add powerful third-party validation here.</p>
              </motion.div>
            ))}
        </div>

        <ContentNote status={data.status} title="Strong foundation here">
          Adding 1-2 quotes from clients who can speak to outcomes would complete the picture beautifully.
        </ContentNote>
      </div>
    </section>
  );
}

