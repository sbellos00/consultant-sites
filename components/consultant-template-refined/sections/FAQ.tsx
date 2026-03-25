"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { FAQData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, usePreviewMode } from "../shared";
import { getFAQNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface FAQProps {
  data: FAQData;
  accentColor?: string;
}

export function FAQ({ data, accentColor = "#2E5C55" }: FAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-32 px-6 bg-[#FFFCF8] border-t border-neutral-200">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4 flex justify-center">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "FAQ")}
          />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-4xl md:text-5xl font-serif text-neutral-900 mb-6 tracking-tight text-center refined-heading"
        >
          {data.headline}
        </motion.h2>

        {showNotes && data.status === "placeholder" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-center text-neutral-500 mb-16 text-sm"
          >
            We've drafted questions your clients likely ask. Your answers will bring this to life.
          </motion.p>
        )}

        <div className="space-y-0 border-t border-neutral-900">
          {data.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`${!faq.answer && showNotes ? "border border-dashed border-amber-400/50 bg-amber-50 rounded-lg my-2 px-4" : "border-b border-neutral-200"}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-8 flex items-center justify-between text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3 pr-8">
                  <span className="text-xl font-serif text-neutral-900 group-hover:text-[#2E5C55] transition-colors">{faq.question}</span>
                  {!faq.answer && showNotes && (
                    <span className="shrink-0 px-2 py-1 text-xs bg-amber-100 text-amber-700 rounded-full font-medium border border-amber-200">
                      Your answer
                    </span>
                  )}
                </div>
                <span
                  className="text-2xl font-light text-neutral-400 transition-transform duration-300"
                  style={{ transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)" }}
                >
                  +
                </span>
              </button>
              <AnimatePresence>
                {openIndex === i && faq.answer && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-8 text-lg text-neutral-600 leading-relaxed font-sans max-w-2xl">{faq.answer}</p>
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
