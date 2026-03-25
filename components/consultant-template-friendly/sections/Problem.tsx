"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PainPointsData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, getIconByKeyword, FriendlyCard, Sparkle, fadeUp, stagger } from "../shared";
import { getPainPointsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ProblemProps {
  data: PainPointsData;
  accentColor?: string;
}

export function Problem({ data, accentColor = "#A28F7A" }: ProblemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const secondaryColor = "#E9DCCB";

  // Show 3 or 6 pain points - never 4 or 5
  // 1-3: show all, 4-5: show 3, 6+: show 6
  const getDisplayCount = (count: number) => {
    if (count <= 3) return count;
    if (count <= 5) return 3;
    return 6;
  };

  const displayCount = getDisplayCount(data.painPoints.length);
  const displayedPainPoints = data.painPoints.slice(0, displayCount);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 opacity-40">
        <Sparkle color={secondaryColor} size={18} />
      </div>
      <div className="absolute bottom-20 left-10 opacity-30">
        <Sparkle color={accentColor} size={14} />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Pain Points")}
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-6 leading-tight">
            {data.headline}
          </h2>
          <p className="text-lg text-stone-600 leading-relaxed">
            {data.description}
          </p>
        </motion.div>

        {/* Pain Points Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayedPainPoints.map((pain, i) => (
            <motion.div key={pain.label} variants={fadeUp}>
              <FriendlyCard className="p-6 h-full" accentBorder accentColor={accentColor}>
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${accentColor}10` }}
                >
                  {getIconByKeyword(pain.iconKeyword, accentColor)}
                </div>
                <h3 className="text-xl font-bold text-stone-800 mb-3">{pain.label}</h3>
                <p className="text-stone-600 leading-relaxed">{pain.text}</p>
              </FriendlyCard>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div
            className="inline-block px-8 py-6 rounded-3xl"
            style={{ backgroundColor: `${secondaryColor}20` }}
          >
            <p className="text-xl md:text-2xl font-medium text-stone-700 italic max-w-2xl">
              "{data.quote}"
            </p>
          </div>
        </motion.div>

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
