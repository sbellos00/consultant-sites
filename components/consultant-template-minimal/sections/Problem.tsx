"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PainPointsData } from "@/lib/consultant-template/types";
import { getPainPointsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, getIconByKeyword, fadeUp, stagger } from "../shared";

interface ProblemProps {
  data: PainPointsData;
  accentColor?: string;
}

export function Problem({ data, accentColor = "#292524" }: ProblemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-amber-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Pain Points")}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left: Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="lg:col-span-1"
          >
            <span 
              className="text-sm font-medium tracking-widest uppercase mb-4 block"
              style={{ color: accentColor }}
            >
              {data.label}
            </span>
            <h2 className="text-3xl md:text-4xl font-medium text-stone-800 mb-6 tracking-tight">
              {data.headline}
            </h2>
            <p className="text-stone-600 leading-relaxed">
              {data.description}
            </p>
          </motion.div>

          {/* Right: Pain Points */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={stagger}
            className="lg:col-span-2 space-y-6"
          >
            {data.painPoints.map((pain) => (
              <motion.div
                key={pain.label}
                variants={fadeUp}
                className="bg-stone-500/10 p-6 rounded-xl border border-stone-300/40"
              >
                <div className="flex items-start gap-4">
                  <div className="text-stone-400 mt-0.5 shrink-0">
                    {getIconByKeyword(pain.iconKeyword)}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-stone-800 mb-2">{pain.label}</h3>
                    <p className="text-stone-900 leading-relaxed">{pain.text}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Quote */}
            <motion.div variants={fadeUp} className="pt-4">
              <blockquote
                className="text-lg text-stone-700 italic pl-6 border-l-2"
                style={{ borderColor: accentColor }}
              >
                "{data.quote}"
              </blockquote>
            </motion.div>
          </motion.div>
        </div>

        {(() => {
          const note = getPainPointsNote(data);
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
