"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { FAQData } from "@/lib/consultant-template/types";
import { getFAQNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, usePreviewMode } from "../shared";

interface FAQProps {
  data: FAQData;
  accentColor?: string;
}

export function FAQ({ data, accentColor = "#292524" }: FAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-amber-50/50">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "FAQ")}
          />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-medium text-stone-800 mb-6 tracking-tight text-center"
        >
          {data.headline}
        </motion.h2>

        {showNotes && data.status === "placeholder" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-center text-stone-500 mb-12 text-sm"
          >
            We've drafted questions your clients likely ask. Your answers will bring this to life.
          </motion.p>
        )}

        <div className="space-y-0">
          {data.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`${!faq.answer && showNotes ? "border border-dashed border-amber-500/40 bg-amber-50 rounded-xl my-2 px-4" : "border-b border-stone-300/40"}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 pr-8">
                  <span className="text-lg font-medium text-stone-800">{faq.question}</span>
                  {!faq.answer && showNotes && (
                    <span className="shrink-0 px-2 py-1 text-xs bg-amber-100 text-amber-700 rounded-full font-medium border border-amber-200">
                      Your answer
                    </span>
                  )}
                </div>
                <span
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all border ${
                    openIndex === i
                      ? "border-transparent"
                      : "bg-stone-500/10 border-stone-300/40"
                  }`}
                  style={openIndex === i ? { backgroundColor: accentColor } : {}}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={openIndex === i ? "white" : "#44403c"}
                    strokeWidth="2"
                    className={`transition-transform ${openIndex === i ? "rotate-45" : ""}`}
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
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
                    <p className="pb-6 text-stone-900 leading-relaxed">{faq.answer}</p>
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
