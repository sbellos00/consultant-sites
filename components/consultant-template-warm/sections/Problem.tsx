"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PainPointsData } from "@/lib/consultant-template/types";
import { getPainPointsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, fadeUp, stagger, getIconByKeyword } from "../shared";

interface ProblemProps {
  data: PainPointsData;
  accentColor?: string;
}

export function Problem({ data, accentColor = "#c45d35" }: ProblemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-stone-800 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Pain Points")}
            onDark
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-white/30" />
              <span className="text-sm font-medium tracking-widest uppercase text-white/60">{data.label}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">{data.headline}</h2>
            <p className="text-white/70 text-lg leading-relaxed">{data.description}</p>
          </motion.div>

          {data.quote && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={isInView ? { opacity: 1, y: 0 } : {}} 
              transition={{ delay: 0.2 }}
              className="flex items-center"
            >
              <div className="relative pl-8 border-l-2" style={{ borderColor: accentColor }}>
                <div 
                  className="absolute -left-4 top-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-2xl font-serif"
                  style={{ backgroundColor: accentColor }}
                >
                  "
                </div>
                <p className="text-xl sm:text-2xl text-white/90 font-serif italic leading-relaxed">
                  {data.quote}
                </p>
              </div>
            </motion.div>
          )}
        </div>

        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data.painPoints.map((pain, i) => (
            <motion.div
              key={pain.label}
              variants={fadeUp}
              className="group bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/20 transition-all duration-300 hover:bg-white/10"
            >
              <div className="mb-6 opacity-60 group-hover:opacity-100 transition-opacity" style={{ color: accentColor }}>
                {getIconByKeyword(pain.iconKeyword)}
              </div>
              <h3 className="text-xl font-serif text-white mb-3">{pain.label}</h3>
              <p className="text-white/60 leading-relaxed">{pain.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {(() => {
          const note = getPainPointsNote(data);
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

