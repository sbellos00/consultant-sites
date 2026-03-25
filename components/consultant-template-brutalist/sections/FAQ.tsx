"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { FAQData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote, brutalSlow, SectionIndex } from "../shared";
import { getFAQNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface FAQProps {
  data: FAQData;
}

export function FAQ({ data }: FAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const { showNotes } = usePreviewMode();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section ref={ref} className="py-32 sm:py-40 bg-[#FAFAFA]">
      <div className="max-w-[1000px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Status */}
        <div className="mb-8 text-center">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "FAQ")}
          />
        </div>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={brutalSlow}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <SectionIndex index="08" />
          </div>
          <h2 className="text-[clamp(32px,5vw,64px)] font-bold text-black leading-[1.05] tracking-[-0.02em]">
            {data.headline}
          </h2>
        </motion.div>

        {showNotes && data.status === "placeholder" && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-center text-black/50 mb-12 font-mono text-[13px] uppercase tracking-wider"
          >
            Your answers will bring this section to life.
          </motion.p>
        )}

        {/* FAQ Items - Brutalist accordion */}
        <div className="border-t-2 border-black">
          {data.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...brutalSlow, delay: i * 0.08 }}
              className={`border-b-2 border-black ${
                !faq.answer && showNotes ? "bg-amber-50" : ""
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full py-6 sm:py-8 flex items-start justify-between gap-6 text-left cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <span className="font-mono text-[13px] text-black/30 pt-1.5">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="text-[18px] sm:text-[20px] font-bold text-black leading-[1.4] group-hover:underline">
                    {faq.question}
                  </span>
                </div>
                <div className="flex items-center gap-3 shrink-0 pt-1.5">
                  {!faq.answer && showNotes && (
                    <span className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider bg-amber-500 text-white">
                      Needs answer
                    </span>
                  )}
                  <motion.div
                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-8 h-8 border-2 border-black flex items-center justify-center"
                  >
                    <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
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
                    <div className="pb-8 pl-12 pr-16">
                      <p className="text-[17px] text-black/60 leading-[1.7] max-w-[600px]">
                        {faq.answer}
                      </p>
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


