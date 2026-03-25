"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { CaseStudiesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote } from "../shared";
import { getCaseStudiesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface CaseStudiesProps {
  data: CaseStudiesData;
  accentColor?: string;
}

export function CaseStudies({ data, accentColor = "#18181b" }: CaseStudiesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-zinc-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Case Studies")}
            onDark
          />
        </div>

        <div className="mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="text-sm font-medium tracking-widest uppercase mb-4 block text-zinc-400"
          >
            {data.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-3xl md:text-4xl font-medium text-white tracking-tight"
          >
            {data.headline}
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {data.caseStudies.map((cs, i) => (
            <motion.div
              key={cs.client}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className="bg-zinc-800/50 rounded-2xl p-8 border border-zinc-700/50"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-zinc-400">{cs.industry}</span>
                <span className="text-sm text-zinc-500">{cs.year}</span>
              </div>
              
              <h3 className="text-xl font-medium text-white mb-4">{cs.client}</h3>
              <p className="text-zinc-400 mb-6 leading-relaxed">{cs.headline}</p>
              
              <div className="pt-6 border-t border-zinc-700/50">
                <div className="mb-4">
                  <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Challenge</span>
                  <p className="text-zinc-400 text-sm mt-1">{cs.challenge}</p>
                </div>
                <div className="mb-4">
                  <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Outcome</span>
                  <p className="text-zinc-400 text-sm mt-1">{cs.outcome}</p>
                </div>
                
                <div className="flex items-baseline gap-2 mt-6">
                  <span className="text-3xl font-medium text-white">{cs.stat.value}</span>
                  <span className="text-sm text-zinc-400">{cs.stat.label}</span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

        {(() => {
          const note = getCaseStudiesNote(data);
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
