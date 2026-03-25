"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { FAQData } from "@/lib/consultant-template/types";
import { getFAQNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote } from "../shared";

interface FAQProps {
  data: FAQData;
  accentColor?: string;
}

export function FAQ({ data, accentColor = "#c45d35" }: FAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4 text-center">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "FAQ")} />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl sm:text-4xl font-serif text-stone-800 mb-4 text-center"
        >
          {data.headline}
        </motion.h2>

        {showNotes && data.status === "placeholder" && (
          <motion.p initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="text-center text-stone-500 mb-12">
            Your answers will bring this to life.
          </motion.p>
        )}

        <div className="space-y-3">
          {data.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl overflow-hidden transition-all ${
                !faq.answer && showNotes ? "border-2 border-dashed border-rose-200 bg-rose-50/50" : "bg-stone-50"
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-6 text-left cursor-pointer"
              >
                <span className="text-stone-800 font-medium pr-4">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === i ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: `${accentColor}10`, color: accentColor }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === i && faq.answer && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-stone-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
                {openIndex === i && !faq.answer && showNotes && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <span className="inline-block px-3 py-1 text-xs bg-rose-100 text-rose-600 rounded-full">Your answer needed</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {(() => {
          const note = getFAQNote(data);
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

