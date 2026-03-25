"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PainPointsData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, ScrollReveal, getIconByKeyword, brutalSlow, SectionIndex } from "../shared";
import { getPainPointsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ProblemProps {
  data: PainPointsData;
}

export function Problem({ data }: ProblemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section ref={ref} className="py-20 sm:py-32 lg:py-40 bg-black text-white overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Pain Points")}
            dark
          />
        </div>

        {/* Section header - Asymmetric editorial layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 mb-12 sm:mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={brutalSlow}
            className="lg:col-span-8"
          >
            <div className="flex items-center gap-4 mb-6">
              <SectionIndex index="01" dark />
              <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-white/50">
                {data.label}
              </span>
            </div>
            <h2 className="text-[clamp(28px,6vw,80px)] font-bold leading-[0.95] tracking-[-0.03em]">
              {data.headline}
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...brutalSlow, delay: 0.2 }}
            className="lg:col-span-4 lg:flex lg:items-end"
          >
            <p className="text-[18px] text-white/60 leading-[1.6] font-light">
              {data.description}
            </p>
          </motion.div>
        </div>

        {/* Pain points grid - Brutalist cards (max 3) */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-1 bg-white/10">
          {data.painPoints.slice(0, 3).map((pain, i) => (
            <ScrollReveal key={pain.label} delay={i * 0.1}>
              <div className="group bg-black p-8 sm:p-10 h-full border border-white/10 hover:border-white/30 transition-colors">
                <div className="flex items-start justify-between mb-8">
                  <div className="text-white/60 group-hover:text-white transition-colors">
                    {getIconByKeyword(pain.iconKeyword)}
                  </div>
                  <span className="font-mono text-[11px] tracking-wider text-white/30">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="text-[24px] sm:text-[28px] font-bold text-white leading-[1.1] tracking-tight mb-4">
                  {pain.label}
                </h3>
                <p className="text-[16px] text-white/50 leading-[1.6]">
                  {pain.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Quote - Full width brutalist treatment */}
        {data.quote && (
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...brutalSlow, delay: 0.5 }}
            className="mt-20 sm:mt-28 border-t border-white/20 pt-16"
          >
            <blockquote className="relative">
              <span className="absolute -top-8 left-0 text-[120px] font-serif text-white/10 leading-none select-none">
                "
              </span>
              <p className="text-[clamp(24px,4vw,48px)] font-bold text-white leading-[1.2] tracking-tight max-w-[1000px]">
                {data.quote}
              </p>
            </blockquote>
          </motion.div>
        )}

        {(() => {
          const note = getPainPointsNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title} dark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} dark />
      </div>
    </section>
  );
}


