"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { FAQData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote } from "../shared";

interface FAQProps {
  data: FAQData;
}

export function FAQ({ data }: FAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-3xl mx-auto">
        <div className="mb-4 text-center">
          <SectionStatus status={data.status} note={data.status === "placeholder" ? "Your voice would make this section authentic" : ""} />
        </div>

        <motion.h2 initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="text-2xl sm:text-3xl font-serif text-white mb-4 sm:mb-6 text-center">
          {data.headline}
        </motion.h2>

        {showNotes && data.status === "placeholder" && (
          <motion.p initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="text-center text-neutral-500 mb-10 sm:mb-16 text-sm sm:text-base">
            We've drafted questions your clients likely ask. Your answers will bring this to life.
          </motion.p>
        )}

        <div className="space-y-3 sm:space-y-4">
          {data.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`p-4 sm:p-6 group ${!faq.answer && showNotes ? "border border-dashed border-amber-500/30 bg-amber-500/5" : "border-b border-neutral-800"}`}
            >
              <div className="flex flex-col sm:flex-row justify-between items-start gap-2 sm:gap-4">
                <span className="text-sm sm:text-base md:text-lg text-white/80">{faq.question}</span>
                {!faq.answer && showNotes && (
                  <span className="shrink-0 px-2 py-1 text-xs bg-amber-500/20 text-amber-400 rounded">Your answer</span>
                )}
              </div>
              {faq.answer && <p className="mt-4 text-neutral-400 text-sm sm:text-base leading-relaxed">{faq.answer}</p>}
            </motion.div>
          ))}
        </div>

        <ContentNote status={data.status} title="Ready for your expertise">
          These are the questions prospects typically ask. A few sentences for each - in your voice - would make this section genuinely helpful.
        </ContentNote>
      </div>
    </section>
  );
}

