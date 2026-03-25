"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { BioData, ConsultantInfo } from "@/lib/consultant-template/types";
import { getBioNote } from "@/lib/consultant-template/preview-helpers";
import { usePreviewMode, ContentNote } from "../shared";

interface BioProps {
  data: BioData;
  consultant: ConsultantInfo;
  accentColor?: string;
  heroHeadshot?: string;
}

export function Bio({ data, consultant, accentColor = "#c45d35", heroHeadshot }: BioProps) {
  // Use bio photo if available, otherwise fall back to hero headshot
  const displayPhoto = data.photo || heroHeadshot;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: accentColor }}>
              {data.label}
            </span>
            <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-800">{data.headline}</h2>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left: Photo + Career */}
          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="lg:col-span-4">
            {/* Photo */}
            <div className="relative mb-8">
              <div className="aspect-square bg-gradient-to-br from-stone-200 to-stone-100 rounded-3xl flex items-center justify-center overflow-hidden">
                {displayPhoto ? (
                  <div className="relative w-full h-full">
                    <img
                      src={displayPhoto}
                      alt={consultant.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Show note if using hero headshot as fallback */}
                    {!data.photo && heroHeadshot && showNotes && (
                      <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-2">
                        <p className="text-amber-600 text-xs font-medium">Using hero image — a dedicated bio photo is recommended</p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center p-8">
                    <div
                      className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl font-serif"
                      style={{ backgroundColor: accentColor }}
                    >
                      {consultant.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    {showNotes ? (
                      <>
                        <p className="text-amber-600 text-sm font-medium mb-1">Photo will go here</p>
                        <p className="text-stone-400 text-xs">Professional headshot recommended</p>
                      </>
                    ) : (
                      <p className="text-stone-400 text-sm font-serif italic">Photo coming soon</p>
                    )}
                  </div>
                )}
              </div>
              {/* Decorative corner */}
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 rounded-3xl -z-10"
                style={{ backgroundColor: `${accentColor}20` }}
              />
            </div>

            {/* Career Timeline */}
            <div className="space-y-4">
              {data.careerPrimary.map((item, i) => (
                <div key={i} className="flex gap-4 text-sm">
                  <span className="text-stone-400 w-28 shrink-0">{item.period}</span>
                  <div>
                    <span className="text-stone-800 font-medium">{item.role}</span>
                    <span className="text-stone-400"> · {item.company}</span>
                  </div>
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
                      <div key={i} className="flex gap-4 text-sm">
                        <span className="text-stone-400 w-28 shrink-0">{item.period}</span>
                        <div>
                          <span className="text-stone-600">{item.role}</span>
                          <span className="text-stone-400"> · {item.company}</span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {data.careerEarlier.length > 0 && (
                <button
                  onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                  className="flex items-center gap-2 text-sm transition-colors mt-2 py-2 cursor-pointer"
                  style={{ color: accentColor }}
                >
                  <span>{showEarlierRoles ? "Show less" : "Earlier roles"}</span>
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
            <div className="mt-8 pt-8 border-t border-stone-200 space-y-3">
              {data.credentials.map((cred, i) => (
                <div key={i} className="text-sm">
                  <span className="font-medium uppercase tracking-wider text-xs" style={{ color: accentColor }}>
                    {cred.type}
                  </span>
                  <p className="text-stone-600 mt-1">{cred.detail}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Narrative + Stats */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="space-y-6 mb-12"
            >
              {data.narrativeParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={i === 0 ? "text-xl text-stone-700 leading-relaxed" : "text-stone-600 leading-relaxed"}
                >
                  {p}
                </p>
              ))}
            </motion.div>

            {data.highlights.length > 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.3 }}
                className="grid sm:grid-cols-2 gap-6 pt-8 border-t border-stone-200"
              >
                {data.highlights.map((h, i) => (
                  <div key={i} className="bg-white rounded-2xl p-6 shadow-sm">
                    <div className="text-4xl font-serif mb-2" style={{ color: accentColor }}>
                      {h.value}
                    </div>
                    <div className="text-sm font-bold text-stone-800 uppercase tracking-wider mb-2">{h.label}</div>
                    {h.context && <p className="text-sm text-stone-500">{h.context}</p>}
                  </div>
                ))}
              </motion.div>
            )}

            {(() => {
              const note = getBioNote(data, !!displayPhoto);
              return note.show ? (
                <ContentNote status={data.status} title={note.title}>
                  {note.message}
                </ContentNote>
              ) : null;
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}

