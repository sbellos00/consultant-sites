"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { BioData, ConsultantInfo } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, usePreviewMode } from "../shared";
import { getBioNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface BioProps {
  data: BioData;
  consultant: ConsultantInfo;
  accentColor?: string;
  heroHeadshot?: string;
}

export function Bio({ data, consultant, accentColor = "#2E5C55", heroHeadshot }: BioProps) {
  // Use bio photo if available, otherwise fall back to hero headshot
  const displayPhoto = data.photo || heroHeadshot;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 sm:py-32 px-6 bg-[#FFFCF8]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Left: Info Card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="lg:col-span-4 lg:sticky lg:top-32 lg:h-fit"
          >
            {/* Photo */}
            {displayPhoto && (
              <div className="aspect-[4/5] max-h-[60vh] lg:max-h-none mb-8 overflow-hidden">
                <img
                  src={displayPhoto}
                  alt={consultant.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            {/* Show note if using hero headshot as fallback */}
            {!data.photo && heroHeadshot && showNotes && (
              <p className="text-amber-600 text-xs font-medium mb-4">Using hero image — bio photo recommended</p>
            )}
            <div className="border-t border-b border-neutral-900 py-8">
              <h3 className="text-2xl sm:text-3xl font-serif text-neutral-900 mb-2 italic">{consultant.name}</h3>
              <p className="text-neutral-500 font-mono text-sm uppercase tracking-wide mb-8">{consultant.role}</p>

              {/* Career Timeline */}
              <div className="space-y-6">
                {data.careerPrimary.map((item, i) => (
                  <div key={i} className="text-sm grid grid-cols-1 gap-1">
                    <span className="text-neutral-400 font-mono text-xs">{item.period}</span>
                    <span className="text-neutral-900 font-medium">{item.role}</span>
                    <span className="text-neutral-500">{item.company}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Narrative */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-8 lg:col-start-6"
          >
            <span className="text-xs font-medium tracking-widest uppercase mb-6 sm:mb-8 block text-neutral-500">
              {data.label}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-neutral-900 mb-8 sm:mb-12 tracking-tight leading-[1.1] refined-heading">
              {data.headline}
            </h2>

            <div className="space-y-6 sm:space-y-8 text-lg sm:text-xl text-neutral-700 leading-relaxed font-serif">
              {data.narrativeParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            {/* Highlights */}
            {data.highlights.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-8 sm:gap-12 pt-12 sm:pt-16 mt-12 sm:mt-16 border-t border-neutral-200">
                {data.highlights.map((h, i) => (
                  <div key={i}>
                    <div className="text-4xl sm:text-5xl font-serif italic text-neutral-900 mb-2">{h.value}</div>
                    <div className="text-[10px] sm:text-xs font-mono text-neutral-500 uppercase tracking-wide mb-2">{h.label}</div>
                    {h.context && <p className="text-sm text-neutral-600 font-sans max-w-xs">{h.context}</p>}
                  </div>
                ))}
              </div>
            )}

            {(() => {
              const note = getBioNote(data, !!displayPhoto);
              return note.show ? (
                <ContentNote status={data.status} title={note.title}>
                  {note.message}
                </ContentNote>
              ) : null;
            })()}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
