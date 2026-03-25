"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { BioData, ConsultantInfo } from "@/lib/consultant-template/types";
import { getBioNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, usePreviewMode } from "../shared";

interface BioProps {
  data: BioData;
  consultant: ConsultantInfo;
  accentColor?: string;
  heroHeadshot?: string;
}

export function Bio({ data, consultant, accentColor = "#292524", heroHeadshot }: BioProps) {
  // Use bio photo if available, otherwise fall back to hero headshot
  const displayPhoto = data.photo || heroHeadshot;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-amber-50/50">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Bio")}
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-16">
          {/* Left: Info Card */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            className="lg:col-span-1"
          >
            <div className="bg-stone-500/10 rounded-2xl p-8 border border-stone-300/40">
              {/* Photo */}
              <div className="w-20 h-20 rounded-full bg-stone-200/60 flex items-center justify-center mb-6 overflow-hidden">
                {displayPhoto ? (
                  <img
                    src={displayPhoto}
                    alt={consultant.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-2xl font-medium text-stone-400">
                    {consultant.name.split(" ").map(n => n[0]).join("")}
                  </span>
                )}
              </div>
              {/* Show note if using hero headshot as fallback */}
              {!data.photo && heroHeadshot && showNotes && (
                <p className="text-amber-600 text-xs font-medium mb-4">Using hero image — bio photo recommended</p>
              )}
              
              <h3 className="text-xl font-medium text-stone-800 mb-1">{consultant.name}</h3>
              <p className="text-stone-500 mb-6">{consultant.role}</p>
              
              {/* Career Timeline */}
              <div className="space-y-4 mb-6">
                {data.careerPrimary.map((item, i) => (
                  <div key={i} className="text-sm">
                    <span className="text-stone-500 block">{item.period}</span>
                    <span className="text-stone-800">{item.role}</span>
                    <span className="text-stone-500"> · {item.company}</span>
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
                          <span className="text-stone-500 block">{item.period}</span>
                          <span className="text-stone-700">{item.role}</span>
                          <span className="text-stone-500"> · {item.company}</span>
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
              <div className="pt-6 border-t border-amber-200/40 space-y-2">
                {data.credentials.map((cred, i) => (
                  <div key={i} className="text-sm">
                    <span className="text-stone-500">{cred.type}:</span>
                    <span className="text-stone-700 ml-1">{cred.detail}</span>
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
            className="lg:col-span-2"
          >
            <span
              className="text-sm font-medium tracking-widest uppercase mb-4 block"
              style={{ color: accentColor }}
            >
              {data.label}
            </span>
            <h2 className="text-3xl md:text-4xl font-medium text-stone-800 mb-8 tracking-tight">
              {data.headline}
            </h2>

            <div className="space-y-6 text-stone-600 leading-relaxed mb-12">
              {data.narrativeParagraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-lg text-stone-700" : ""}>{p}</p>
              ))}
            </div>

            {/* Highlights */}
            {data.highlights.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-8 pt-8 border-t border-amber-200/50">
                {data.highlights.map((h, i) => (
                  <div key={i}>
                    <div className="text-4xl font-medium text-stone-800 mb-2" style={{ fontFamily: '"ITC Garamond Condensed", Georgia, serif' }}>{h.value}</div>
                    <div className="text-xs font-medium text-stone-500 uppercase tracking-widest mb-1">{h.label}</div>
                    {h.context && <p className="text-sm text-stone-500">{h.context}</p>}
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
