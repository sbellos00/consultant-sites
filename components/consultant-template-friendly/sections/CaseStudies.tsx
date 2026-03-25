"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { CaseStudiesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, usePreviewMode, Sparkle } from "../shared";
import { getCaseStudiesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface CaseStudiesProps {
  data: CaseStudiesData;
  accentColor?: string;
}

export function CaseStudies({ data, accentColor = "#A28F7A" }: CaseStudiesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const secondaryColor = "#E9DCCB";
  const { showNotes } = usePreviewMode();

  return (
    <section id="work" ref={ref} className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-24 left-16 opacity-40">
        <Sparkle color={secondaryColor} size={20} />
      </div>
      <div className="absolute bottom-32 right-20 opacity-30">
        <Sparkle color={accentColor} size={16} />
      </div>
      <div
        className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-5"
        style={{ backgroundColor: accentColor }}
      />

      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Case Studies")}
          />
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
          >
            {data.label}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 leading-tight">
            {data.headline}
          </h2>
        </motion.div>

        {/* Case Studies - Bento Grid Layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {data.caseStudies.map((cs, i) => (
            <motion.div
              key={cs.client}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.15 }}
              className={`relative group ${i === 0 ? "md:col-span-2" : ""}`}
            >
              {/* Card with playful background */}
              <div className="relative">
                <motion.div
                  className="absolute inset-0 rounded-[32px] transition-all duration-300"
                  style={{
                    backgroundColor: i % 2 === 0 ? `${secondaryColor}50` : `${accentColor}20`,
                    transform: "rotate(1deg)",
                  }}
                />

                <div
                  className={`relative bg-white rounded-[32px] shadow-xl shadow-stone-200/50 overflow-hidden transition-transform duration-300 group-hover:-translate-y-1 ${
                    cs.isPlaceholder && showNotes ? "ring-2 ring-dashed ring-sky-400/50" : ""
                  }`}
                >
                  {/* Featured (first) case study layout */}
                  {i === 0 ? (
                    <div className="grid md:grid-cols-2">
                      {/* Left side - Visual */}
                      <div
                        className="p-8 md:p-12 flex flex-col justify-center relative overflow-hidden"
                        style={{ backgroundColor: `${accentColor}08` }}
                      >
                        {/* Decorative pattern */}
                        <div className="absolute inset-0 opacity-10">
                          <svg width="100%" height="100%" className="absolute inset-0">
                            <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                              <circle cx="2" cy="2" r="1.5" fill={accentColor} />
                            </pattern>
                            <rect width="100%" height="100%" fill="url(#dots)" />
                          </svg>
                        </div>

                        <div className="relative">
                          <motion.div
                            className="text-7xl md:text-8xl font-bold mb-4"
                            style={{ color: accentColor }}
                            whileHover={{ scale: 1.05 }}
                          >
                            {cs.stat.value}
                          </motion.div>
                          <p className="text-lg text-stone-700 font-medium">{cs.stat.label}</p>
                        </div>
                      </div>

                      {/* Right side - Content */}
                      <div className="p-8 md:p-12">
                        {/* Draft badge */}
                        {cs.isPlaceholder && showNotes && (
                          <div className="mb-4">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-sky-100 text-sky-700 font-medium">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 16v-4M12 8h.01" />
                              </svg>
                              Draft - needs your input
                            </span>
                          </div>
                        )}

                        <div className="flex items-center gap-3 mb-4">
                          <span
                            className="px-3 py-1 rounded-full text-xs font-semibold"
                            style={{ backgroundColor: `${secondaryColor}30`, color: "#3D3938" }}
                          >
                            {cs.industry}
                          </span>
                          <span className="text-sm text-stone-400">{cs.year}</span>
                        </div>

                        <h3 className="text-2xl md:text-3xl font-bold text-stone-800 mb-4">{cs.client}</h3>
                        <p className="text-stone-600 mb-6 leading-relaxed">{cs.headline}</p>

                        <div className="space-y-4">
                          <div className="p-4 rounded-2xl bg-stone-50">
                            <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block mb-2">
                              The Challenge
                            </span>
                            <p className="text-stone-700 text-sm">{cs.challenge}</p>
                          </div>
                          <div
                            className="p-4 rounded-2xl"
                            style={{ backgroundColor: `${accentColor}08` }}
                          >
                            <span className="text-xs font-semibold uppercase tracking-wider block mb-2" style={{ color: accentColor }}>
                              The Outcome
                            </span>
                            <p className="text-stone-700 text-sm">{cs.outcome}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Regular case study card */
                    <div className="p-8">
                      {/* Draft badge */}
                      {cs.isPlaceholder && showNotes && (
                        <div className="absolute top-4 right-4">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs bg-sky-100 text-sky-700 font-medium">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <circle cx="12" cy="12" r="10" />
                              <path d="M12 16v-4M12 8h.01" />
                            </svg>
                            Draft
                          </span>
                        </div>
                      )}

                      {/* Header */}
                      <div className="flex items-center gap-3 mb-4">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-semibold"
                          style={{ backgroundColor: `${secondaryColor}30`, color: "#3D3938" }}
                        >
                          {cs.industry}
                        </span>
                        <span className="text-sm text-stone-400">{cs.year}</span>
                      </div>

                      {/* Client & headline */}
                      <h3 className="text-2xl font-bold text-stone-800 mb-3">{cs.client}</h3>
                      <p className="text-stone-600 mb-6 leading-relaxed">{cs.headline}</p>

                      {/* Challenge & Outcome in tabs-like design */}
                      <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <div className="p-4 rounded-2xl bg-stone-50">
                          <span className="text-xs font-semibold text-stone-500 uppercase tracking-wider block mb-2">
                            Challenge
                          </span>
                          <p className="text-stone-700 text-sm leading-relaxed">{cs.challenge}</p>
                        </div>
                        <div
                          className="p-4 rounded-2xl"
                          style={{ backgroundColor: `${accentColor}08` }}
                        >
                          <span className="text-xs font-semibold uppercase tracking-wider block mb-2" style={{ color: accentColor }}>
                            Outcome
                          </span>
                          <p className="text-stone-700 text-sm leading-relaxed">{cs.outcome}</p>
                        </div>
                      </div>

                      {/* Stat highlight */}
                      <div
                        className="flex items-center gap-4 p-4 rounded-2xl"
                        style={{ backgroundColor: `${secondaryColor}15` }}
                      >
                        <motion.span
                          className="text-4xl font-bold"
                          style={{ color: accentColor }}
                          whileHover={{ scale: 1.1 }}
                        >
                          {cs.stat.value}
                        </motion.span>
                        <span className="text-stone-600 text-sm font-medium">{cs.stat.label}</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, x: 5 }}
            className="inline-flex items-center gap-2 text-lg font-semibold transition-all"
            style={{ color: accentColor }}
          >
            Want results like these?
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>

        {(() => {
          const note = getCaseStudiesNote(data);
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
