"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { CaseStudiesData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote } from "../shared";

interface CaseStudiesProps {
  data: CaseStudiesData;
}

export function CaseStudies({ data }: CaseStudiesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={data.status === "inferred" ? "Based on your roles - real outcomes would make these powerful" : ""} />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="mb-12 sm:mb-16 md:mb-24">
          <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 sm:mb-4 block uppercase">{data.label}</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-white">{data.headline}</h2>
        </motion.div>
      </div>

      <div className="space-y-0">
        {data.caseStudies.map((study, i) => (
          <motion.article
            key={study.client}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: i * 0.2 }}
            className={`border-t border-white/10 ${i === data.caseStudies.length - 1 ? "border-b" : ""} ${study.isPlaceholder && showNotes ? "relative" : ""}`}
          >
            {study.isPlaceholder && showNotes && (
              <div className="absolute top-3 sm:top-4 right-3 sm:right-4 z-10">
                <span className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-sm bg-sky-500/20 text-sky-300 border border-sky-500/40 font-medium">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="sm:w-3.5 sm:h-3.5">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                  <span className="hidden sm:inline">Draft - awaiting your story</span>
                  <span className="sm:hidden">Draft</span>
                </span>
              </div>
            )}

            <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 py-10 sm:py-16 md:py-20 lg:py-32">
              <div className="grid lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-20">
                <div className="lg:col-span-3 flex flex-col sm:flex-row lg:flex-col gap-2 sm:gap-6 lg:gap-0">
                  <div className="lg:mb-8">
                    <div className="text-sm text-neutral-400 uppercase tracking-widest mb-1">{study.industry}</div>
                    <div className="text-white font-serif text-lg sm:text-xl md:text-2xl">{study.client}</div>
                  </div>
                  <div className="text-neutral-600 text-xs sm:text-sm">{study.year}</div>
                </div>

                <div className="lg:col-span-9">
                  <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-serif text-white mb-6 sm:mb-8 md:mb-12 leading-tight">{study.headline}</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12 mb-8 sm:mb-10 md:mb-12">
                    <div>
                      <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-2 sm:mb-3 md:mb-4">Challenge</h4>
                      <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">{study.challenge}</p>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-2 sm:mb-3 md:mb-4">Approach</h4>
                      <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">{study.approach}</p>
                    </div>
                    <div className="sm:col-span-2 md:col-span-1">
                      <h4 className="text-sm font-bold text-indigo-400 uppercase tracking-widest mb-2 sm:mb-3 md:mb-4">Outcome</h4>
                      <p className="text-neutral-400 leading-relaxed text-sm sm:text-base">{study.outcome}</p>
                    </div>
                  </div>

                  <motion.div
                    className="pt-6 sm:pt-8 border-t border-white/10 inline-block group cursor-default"
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: i * 0.2 + 0.5 }}
                    whileHover={{ x: 8 }}
                  >
                    <motion.div
                      className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-white group-hover:text-indigo-400 transition-colors"
                      initial={{ scale: 0.9 }}
                      animate={isInView ? { scale: 1 } : {}}
                      transition={{ delay: i * 0.2 + 0.6, type: "spring", stiffness: 200 }}
                    >
                      {study.stat.value}
                    </motion.div>
                    <div className="text-sm uppercase tracking-widest text-neutral-400 mt-1 sm:mt-2 group-hover:text-neutral-300 transition-colors">{study.stat.label}</div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 mt-6 sm:mt-8">
        <ContentNote status={data.status} title="These case studies show what's possible">
          With your input on specific outcomes, metrics, and transformation stories, these can become powerful proof points for potential clients.
        </ContentNote>
      </div>
    </section>
  );
}

