"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { FAQData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote, appleSlow } from "../shared";
import { getFAQNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface FAQProps {
  data: FAQData;
  accentColor?: string;
}

export function FAQ({ data, accentColor = "#0071e3" }: FAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const { showNotes } = usePreviewMode();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-black">
      <div className="max-w-[800px] mx-auto">
        {/* Status */}
        <div className="mb-8 text-center">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "FAQs")}
            dark
          />
        </div>

        {/* Section header */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={appleSlow}
          className="text-[clamp(36px,5vw,56px)] font-bold text-white text-center leading-[1.1] tracking-[-0.02em] mb-16"
        >
          {data.headline}
        </motion.h2>

        {showNotes && data.status === "placeholder" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-center text-[#a1a1a6] mb-12 text-[17px]"
          >
            Your answers will bring this section to life.
          </motion.p>
        )}

        {/* FAQ Items - Apple accordion style */}
        <div className="space-y-0">
          {data.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...appleSlow, delay: i * 0.08 }}
              className={`border-b border-white/10 ${
                !faq.answer && showNotes ? "bg-amber-500/5" : ""
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
              >
                <span className="text-[17px] sm:text-[19px] text-white font-medium leading-[1.4] transition-colors" style={{ ['--hover-color' as string]: accentColor }}>
                  {faq.question}
                </span>
                <div className="flex items-center gap-3 shrink-0">
                  {!faq.answer && showNotes && (
                    <span className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide bg-amber-500/20 text-amber-400 rounded-full">
                      Needs answer
                    </span>
                  )}
                  <motion.div
                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-6 h-6 flex items-center justify-center"
                  >
                    <svg className="w-5 h-5 text-[#86868b]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                    </svg>
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {openIndex === i && faq.answer && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 text-[17px] text-[#a1a1a6] leading-[1.6] pr-12">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {(() => {
          const note = getFAQNote(data);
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
