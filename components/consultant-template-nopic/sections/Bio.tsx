"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { BioData, ConsultantInfo } from "@/lib/consultant-template/types";
import { getBioNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, fadeUp, usePreviewMode } from "../shared";

interface BioProps {
  data: BioData;
  consultant: ConsultantInfo;
  accentColor?: string;
}

export function Bio({ data, consultant, accentColor = "#1a1a1a" }: BioProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Bio")} />
        </div>

        <div className="grid lg:grid-cols-[1fr_2fr] gap-16">
          {/* Left: Info — no photo, text-only */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
          >
            {/* Initials badge instead of photo */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold mb-6"
              style={{ backgroundColor: accentColor }}
            >
              {consultant.name.split(" ").map(n => n[0]).join("")}
            </div>

            <h3 className="text-2xl font-bold text-neutral-900 mb-1">{consultant.name}</h3>
            <p className="text-neutral-500 mb-8">{consultant.role}</p>

            {/* Career Timeline */}
            <div className="space-y-4 mb-6">
              {data.careerPrimary.map((item, i) => (
                <div key={i} className="text-sm">
                  <span className="text-neutral-400 block text-xs font-medium">{item.period}</span>
                  <span className="text-neutral-900 font-medium">{item.role}</span>
                  <span className="text-neutral-500"> · {item.company}</span>
                </div>
              ))}

              <AnimatePresence>
                {showEarlierRoles && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-4 overflow-hidden"
                  >
                    {data.careerEarlier.map((item, i) => (
                      <div key={i} className="text-sm">
                        <span className="text-neutral-400 block text-xs font-medium">{item.period}</span>
                        <span className="text-neutral-700 font-medium">{item.role}</span>
                        <span className="text-neutral-500"> · {item.company}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {data.careerEarlier.length > 0 && (
                <button
                  onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                  className="text-sm font-medium flex items-center gap-1 cursor-pointer"
                  style={{ color: accentColor }}
                >
                  {showEarlierRoles ? "Show less" : "Earlier roles"}
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    className={`transition-transform ${showEarlierRoles ? "rotate-180" : ""}`}
                  >
                    <path d="M2 4l4 4 4-4" />
                  </svg>
                </button>
              )}
            </div>

            {/* Credentials */}
            <div className="pt-6 border-t border-neutral-200 space-y-2">
              {data.credentials.map((cred, i) => (
                <div key={i} className="text-sm">
                  <span className="text-neutral-400">{cred.type}:</span>
                  <span className="text-neutral-700 ml-1">{cred.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Narrative */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight mb-8"
            >
              {data.headline}
            </motion.h2>

            <div className="space-y-6 text-neutral-600 leading-relaxed mb-12">
              {data.narrativeParagraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-lg text-neutral-700" : ""}>{p}</p>
              ))}
            </div>

            {/* Highlights */}
            {data.highlights.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-8 pt-8 border-t border-neutral-200">
                {data.highlights.map((h, i) => (
                  <div key={i}>
                    <div className="text-4xl font-bold text-neutral-900 mb-2">{h.value}</div>
                    <div className="text-xs font-medium text-neutral-500 uppercase tracking-widest mb-1">{h.label}</div>
                    {h.context && <p className="text-sm text-neutral-500">{h.context}</p>}
                  </div>
                ))}
              </div>
            )}

            {(() => {
              const note = getBioNote(data, false);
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
