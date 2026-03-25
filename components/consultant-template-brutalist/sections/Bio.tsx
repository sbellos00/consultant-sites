"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { BioData, ConsultantInfo } from "@/lib/consultant-template/types";
import { usePreviewMode, ContentNote, brutalSlow, SectionIndex } from "../shared";
import { getBioNote } from "@/lib/consultant-template/preview-helpers";

interface BioProps {
  data: BioData;
  consultant: ConsultantInfo;
  heroHeadshot?: string;
}

export function Bio({ data, consultant, heroHeadshot }: BioProps) {
  // Use bio photo if available, otherwise fall back to hero headshot
  const displayPhoto = data.photo || heroHeadshot;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();

  return (
    <section id="about" ref={ref} className="py-20 sm:py-32 lg:py-40 bg-white border-y-2 border-black">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={brutalSlow}
          className="mb-12 sm:mb-20 lg:mb-28"
        >
          <div className="flex items-center gap-4 mb-6">
            <SectionIndex index="07" />
            <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-black/50">
              {data.label}
            </span>
          </div>
          <h2 className="text-[clamp(28px,6vw,80px)] font-bold text-black leading-[0.95] tracking-[-0.03em] max-w-[900px]">
            {data.headline}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: Photo + Career */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={brutalSlow}
            className="lg:col-span-5 space-y-8"
          >
            {/* Photo - Stark brutalist frame */}
            <div className="relative">
              <div className="aspect-[4/5] bg-black/5 border-2 border-black overflow-hidden">
                {displayPhoto ? (
                  <>
                    <img
                      src={displayPhoto}
                      alt={consultant.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Show note if using hero headshot as fallback */}
                    {!data.photo && heroHeadshot && showNotes && (
                      <div className="absolute bottom-0 left-0 right-0 bg-white border-t-2 border-black px-4 py-2">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-600">Using hero image — bio photo recommended</p>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-8">
                      <div className="w-28 h-28 border-4 border-black mx-auto mb-6 flex items-center justify-center">
                        <span className="text-[48px] font-bold text-black">
                          {consultant.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      {showNotes && (
                        <>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 mb-2">Photo will go here</p>
                          <p className="text-[14px] text-black/50 max-w-[200px] mx-auto">
                            Professional headshot or LinkedIn photo
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
              {/* Corner label */}
              <div className="absolute -bottom-4 -right-4 bg-black text-white px-4 py-2 font-mono text-[11px] uppercase tracking-wider">
                {consultant.location}
              </div>
            </div>

            {/* Career Timeline */}
            <div className="border-2 border-black p-6">
              <h3 className="font-mono text-[11px] uppercase tracking-wider text-black/50 mb-6 pb-4 border-b border-black/10">
                Experience
              </h3>
              <div className="space-y-5">
                {data.careerPrimary.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="font-mono text-[13px] text-black/40 w-24 shrink-0">{item.period}</span>
                    <div>
                      <span className="text-[14px] font-bold text-black">{item.role}</span>
                      <span className="text-[14px] text-black/50"> — {item.company}</span>
                    </div>
                  </div>
                ))}

                <AnimatePresence>
                  {showEarlierRoles && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-5 overflow-hidden pt-5 border-t border-black/10"
                    >
                      {data.careerEarlier.map((item, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="font-mono text-[13px] text-black/30 w-24 shrink-0">{item.period}</span>
                          <div>
                            <span className="text-[14px] text-black/60">{item.role}</span>
                            <span className="text-[14px] text-black/40"> — {item.company}</span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {data.careerEarlier.length > 0 && (
                  <button
                    onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                    className="flex items-center gap-2 font-mono text-[12px] uppercase tracking-wider text-black hover:text-black/60 transition-colors cursor-pointer pt-4"
                  >
                    {showEarlierRoles ? "Show less" : "Earlier roles"}
                    <svg
                      className={`w-4 h-4 transition-transform ${showEarlierRoles ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Credentials */}
            <div className="space-y-3">
              {data.credentials.map((cred, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-black bg-black/5 px-2 py-1">
                    {cred.type}
                  </span>
                  <span className="text-[14px] text-black/70">{cred.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Narrative + Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ ...brutalSlow, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="space-y-8 mb-16">
              {data.narrativeParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={`leading-[1.7] ${
                    i === 0
                      ? "text-[22px] sm:text-[26px] text-black tracking-tight"
                      : "text-[17px] text-black/60"
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>

            {data.highlights.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-px border-2 border-black">
                {data.highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ ...brutalSlow, delay: 0.3 + i * 0.1 }}
                    className="bg-white p-8 border-r border-b border-black last:border-r-0"
                  >
                    <div className="text-[56px] sm:text-[72px] font-bold text-black leading-none tracking-[-0.03em] mb-2">
                      {h.value}
                    </div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-black/40 mb-2">
                      {h.label}
                    </div>
                    {h.context && (
                      <p className="text-[14px] text-black/50 leading-[1.5]">{h.context}</p>
                    )}
                  </motion.div>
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

