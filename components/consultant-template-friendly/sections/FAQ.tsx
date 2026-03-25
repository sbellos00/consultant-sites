"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { FAQData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, usePreviewMode, Sparkle } from "../shared";
import { getFAQNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface FAQProps {
  data: FAQData;
  accentColor?: string;
}

export function FAQ({ data, accentColor = "#A28F7A" }: FAQProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const { showNotes } = usePreviewMode();
  const secondaryColor = "#E9DCCB";

  // FAQ-related icons for visual interest
  const questionIcons = [
    // Chat bubble
    <svg key="chat" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>,
    // Lightbulb
    <svg key="bulb" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
    </svg>,
    // Clock
    <svg key="clock" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>,
    // Star
    <svg key="star" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>,
    // Heart
    <svg key="heart" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>,
    // Check circle
    <svg key="check" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M9 12l2 2 4-4" />
    </svg>,
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-[#FDF8F3] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-16 opacity-30">
        <Sparkle color={secondaryColor} size={16} />
      </div>
      <div className="absolute bottom-32 left-12 opacity-40">
        <Sparkle color={accentColor} size={20} />
      </div>
      <div
        className="absolute -bottom-32 -right-32 w-64 h-64 rounded-full opacity-10"
        style={{ backgroundColor: accentColor }}
      />

      <div className="max-w-3xl mx-auto relative z-10">
        <div className="mb-4 flex justify-center">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "FAQ")}
          />
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-12"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
          >
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-6 leading-tight">
            {data.headline}
          </h2>
          {showNotes && data.status === "placeholder" && (
            <p className="text-stone-500 text-sm">
              We've drafted questions your clients likely ask. Your answers will bring this to life.
            </p>
          )}
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {data.faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className="relative group"
            >
              {/* Playful offset background */}
              <div
                className={`absolute inset-0 rounded-2xl transition-all duration-300 ${openIndex === i ? "rotate-1" : "rotate-0"}`}
                style={{ backgroundColor: openIndex === i ? `${secondaryColor}40` : "transparent" }}
              />

              <div
                className={`relative bg-white rounded-2xl shadow-lg shadow-stone-200/30 overflow-hidden transition-all duration-300 ${
                  !faq.answer && showNotes ? "ring-2 ring-dashed ring-amber-400/50" : ""
                } ${openIndex === i ? "-translate-y-0.5" : ""}`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full p-6 flex items-center gap-4 text-left cursor-pointer group/btn"
                >
                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300"
                    style={{
                      backgroundColor: openIndex === i ? `${accentColor}15` : "#F5F5F4",
                      color: openIndex === i ? accentColor : "#78716C"
                    }}
                  >
                    {questionIcons[i % questionIcons.length]}
                  </div>

                  {/* Question */}
                  <div className="flex-1 pr-4">
                    <span className="text-lg font-semibold text-stone-800 group-hover/btn:text-stone-900 transition-colors">
                      {faq.question}
                    </span>
                    {!faq.answer && showNotes && (
                      <span className="ml-3 inline-block px-2 py-1 text-xs bg-amber-100 text-amber-700 rounded-full font-medium">
                        Your answer
                      </span>
                    )}
                  </div>

                  {/* Toggle icon - playful chevron */}
                  <motion.div
                    animate={{ rotate: openIndex === i ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300"
                    style={{
                      backgroundColor: openIndex === i ? accentColor : "#F5F5F4",
                    }}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={openIndex === i ? "white" : "#78716C"}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === i && faq.answer && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-0">
                        <div
                          className="p-4 rounded-xl leading-relaxed text-stone-600"
                          style={{ backgroundColor: `${accentColor}05` }}
                        >
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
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
        <MetaNote meta={data._meta} status={data.status} onDark />
      </div>
    </section>
  );
}
