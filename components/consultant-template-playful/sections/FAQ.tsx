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

export function FAQ({ data, accentColor = "#18181b" }: FAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-zinc-900">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4 flex justify-center">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "FAQ")}
            onDark
          />
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl font-medium text-white mb-6 tracking-tight text-center"
        >
          {data.headline}
        </motion.h2>

        {showNotes && data.status === "placeholder" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-center text-zinc-500 mb-12 text-sm"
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
              className={`${!faq.answer && showNotes ? "border border-dashed border-amber-500/30 bg-amber-500/5 rounded-xl my-2 px-4" : "border-b border-zinc-800"}`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 pr-8">
                  <span className="text-lg font-medium text-white">{faq.question}</span>
                  {!faq.answer && showNotes && (
                    <span className="shrink-0 px-2 py-1 text-xs bg-amber-500/20 text-amber-400 rounded-full font-medium">
                      Your answer
                    </span>
                  )}
                </div>
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors"
                  style={{ backgroundColor: openIndex === i ? accentColor : "#27272a" }}
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={openIndex === i ? "white" : "#a1a1aa"}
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
                    <p className="pb-6 text-zinc-400 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {(() => {
          const note = getFAQNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title} onDark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} onDark />
      </div>
    </section>
  );
}
