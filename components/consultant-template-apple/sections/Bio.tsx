"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { BioData, ConsultantInfo } from "@/lib/consultant-template/types";
import { usePreviewMode, ContentNote, appleSlow } from "../shared";
import { getBioNote } from "@/lib/consultant-template/preview-helpers";

interface BioProps {
  data: BioData;
  consultant: ConsultantInfo;
  accentColor?: string;
  heroHeadshot?: string;
}

export function Bio({ data, consultant, accentColor = "#0071e3", heroHeadshot }: BioProps) {
  // Use bio photo if available, otherwise fall back to hero headshot
  const displayPhoto = data.photo || heroHeadshot;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();

  return (
    <section id="about" ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-white">
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <div className="text-center mb-20 sm:mb-28">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={appleSlow}
            className="text-[12px] font-semibold tracking-[0.1em] text-[#6e6e73] uppercase mb-6"
          >
            {data.label}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.1 }}
            className="text-[clamp(40px,6vw,80px)] font-bold text-[#1d1d1f] leading-[1.05] tracking-[-0.03em]"
          >
            {data.headline}
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: Photo + Career */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={appleSlow}
            className="lg:col-span-5 space-y-8"
          >
            {/* Photo - Apple style rounded rectangle */}
            <div className="relative aspect-[4/5] bg-[#f5f5f7] rounded-[28px] overflow-hidden">
              {displayPhoto ? (
                <>
                  <img
                    src={displayPhoto}
                    alt={consultant.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Show note if using hero headshot as fallback */}
                  {!data.photo && heroHeadshot && showNotes && (
                    <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-2xl px-4 py-2">
                      <p className="text-[13px] font-medium text-sky-600">Using hero image — a dedicated bio photo is recommended</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-[#1d1d1f] to-[#3d3d3f] mx-auto mb-6 flex items-center justify-center">
                      <span className="text-[48px] font-bold text-white">
                        {consultant.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    {showNotes && (
                      <>
                        <p className="text-[14px] font-medium text-sky-600 mb-2">Photo will go here</p>
                        <p className="text-[14px] text-[#86868b] max-w-[200px] mx-auto">
                          Professional headshot or LinkedIn photo
                        </p>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Career Timeline */}
            <div className="bg-[#f5f5f7] rounded-[20px] p-6">
              <h3 className="text-[12px] font-semibold tracking-[0.1em] text-[#86868b] uppercase mb-5">
                Experience
              </h3>
              <div className="space-y-5">
                {data.careerPrimary.map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <span className="text-[14px] text-[#86868b] w-28 shrink-0">{item.period}</span>
                    <div>
                      <span className="text-[14px] font-medium text-[#1d1d1f]">{item.role}</span>
                      <span className="text-[14px] text-[#86868b]"> · {item.company}</span>
                    </div>
                  </div>
                ))}

                <AnimatePresence>
                  {showEarlierRoles && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-5 overflow-hidden"
                    >
                      {data.careerEarlier.map((item, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="text-[14px] text-[#86868b] w-28 shrink-0">{item.period}</span>
                          <div>
                            <span className="text-[14px] text-[#1d1d1f]/70">{item.role}</span>
                            <span className="text-[14px] text-[#86868b]"> · {item.company}</span>
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {data.careerEarlier.length > 0 && (
                  <button
                    onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                    className="flex items-center gap-2 text-[14px] font-medium hover:underline cursor-pointer"
                    style={{ color: accentColor }}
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
                <div key={i} className="text-[14px]">
                  <span className="font-semibold uppercase tracking-wide" style={{ color: accentColor }}>{cred.type}</span>
                  <span className="text-[#1d1d1f] ml-2">{cred.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Narrative + Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="space-y-6 mb-16">
              {data.narrativeParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={`leading-[1.6] ${
                    i === 0
                      ? "text-[21px] sm:text-[24px] text-[#1d1d1f] tracking-[-0.01em]"
                      : "text-[17px] text-[#86868b]"
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>

            {data.highlights.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-8 pt-12 border-t border-black/10">
                {data.highlights.map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ ...appleSlow, delay: 0.3 + i * 0.1 }}
                  >
                    <div className="text-[56px] font-bold text-[#1d1d1f] leading-none tracking-[-0.03em] mb-2">
                      {h.value}
                    </div>
                    <div className="text-[12px] font-semibold text-[#86868b] uppercase tracking-[0.1em] mb-2">
                      {h.label}
                    </div>
                    {h.context && (
                      <p className="text-[14px] text-[#86868b] leading-[1.5]">{h.context}</p>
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
