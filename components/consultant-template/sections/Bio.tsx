"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { BioData, ConsultantInfo } from "@/lib/consultant-template/types";
import { usePreviewMode, ContentNote } from "../shared";

interface BioProps {
  data: BioData;
  consultant: ConsultantInfo;
  heroHeadshot?: string;
}

export function Bio({ data, consultant, heroHeadshot }: BioProps) {
  // Use bio photo if available, otherwise fall back to hero headshot
  const displayPhoto = data.photo || heroHeadshot;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="mb-10 sm:mb-16 md:mb-20">
          <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 sm:mb-4 block uppercase">{data.label}</span>
          <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-white">{data.headline}</h2>
        </motion.div>

        {/* DESKTOP Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-16 xl:gap-20">
          {/* Left: Image + Career Timeline */}
          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="lg:col-span-5 space-y-8">
            <motion.div
              className="relative aspect-4/5 bg-neutral-900 overflow-hidden rounded-lg shadow-lg group"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              {displayPhoto ? (
                <>
                  <img
                    src={displayPhoto}
                    alt={consultant.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Show note if using hero headshot as fallback */}
                  {!data.photo && heroHeadshot && showNotes && (
                    <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-sm rounded-lg px-4 py-2">
                      <p className="text-sky-300 text-xs font-medium">Using hero image — a dedicated bio photo is recommended</p>
                    </div>
                  )}
                </>
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/30 via-neutral-900 to-neutral-800 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-28 h-28 rounded-full bg-gradient-to-br from-indigo-800/30 to-neutral-800 mx-auto mb-6 flex items-center justify-center border border-indigo-500/20">
                      <span className="text-5xl font-serif text-white/50">
                        {consultant.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </span>
                    </div>
                    {showNotes ? (
                      <>
                        <p className="text-sky-300 text-sm font-medium mb-2">Photo will go here</p>
                        <p className="text-neutral-400 text-sm max-w-[200px] mx-auto leading-relaxed">
                          We can use your LinkedIn profile picture or a professional headshot.
                        </p>
                      </>
                    ) : (
                      <p className="text-white/50 text-sm font-serif italic">Photo coming soon</p>
                    )}
                  </div>
                </div>
              )}
            </motion.div>

            {/* Career Timeline */}
            <div className="space-y-4">
              {data.careerPrimary.map((item, i) => (
                <div key={i} className="flex gap-4 text-sm">
                  <span className="text-neutral-500 w-24 shrink-0">{item.period}</span>
                  <div>
                    <span className="text-white">{item.role}</span>
                    <span className="text-neutral-500"> · {item.company}</span>
                  </div>
                </div>
              ))}

              <AnimatePresence>
                {showEarlierRoles && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-4 overflow-hidden">
                    {data.careerEarlier.map((item, i) => (
                      <div key={i} className="flex gap-4 text-sm">
                        <span className="text-neutral-500 w-24 shrink-0">{item.period}</span>
                        <div>
                          <span className="text-neutral-300">{item.role}</span>
                          <span className="text-neutral-500"> · {item.company}</span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {data.careerEarlier.length > 0 && (
                <button
                  onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                  className="flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-200 transition-colors mt-2 py-2 cursor-pointer"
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
            <div className="space-y-2">
              {data.credentials.map((cred, i) => (
                <div key={i} className="text-sm leading-relaxed">
                  <span className="text-indigo-400/70 uppercase tracking-wider">{cred.type}:</span>
                  <span className="text-neutral-300 ml-2">{cred.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Narrative + Highlights */}
          <div className="lg:col-span-7">
            <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }} className="space-y-6 text-neutral-400 leading-relaxed mb-12">
              {data.narrativeParagraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-lg text-white/80" : "text-base"}>
                  {p}
                </p>
              ))}
            </motion.div>

            {data.highlights.length > 0 && (
              <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }} className="grid grid-cols-2 gap-12 pt-10 border-t border-white/10">
                {data.highlights.map((h, i) => (
                  <div key={i}>
                    <div className="text-5xl font-serif text-white mb-2">{h.value}</div>
                    <div className="text-sm font-bold text-neutral-400 uppercase tracking-widest mb-2">{h.label}</div>
                    {h.context && <p className="text-sm text-neutral-500 leading-relaxed">{h.context}</p>}
                  </div>
                ))}
              </motion.div>
            )}

            <ContentNote status={data.status} title="Highlight stats">
              Are these numbers accurate? Are there other metrics you'd rather showcase here?
            </ContentNote>
          </div>
        </div>

        {/* MOBILE Layout */}
        <div className="lg:hidden space-y-8">
          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="flex items-center gap-4">
            <div className="relative shrink-0">
              {displayPhoto ? (
                <img
                  src={displayPhoto}
                  alt={consultant.name}
                  className="w-20 h-20 rounded-full object-cover border border-white/10"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-800/30 to-neutral-800 flex items-center justify-center border border-indigo-500/20">
                  <span className="text-2xl font-serif text-white/50">
                    {consultant.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                </div>
              )}
              <div className="absolute -inset-1 rounded-full border border-white/10 -z-10" />
            </div>
            <div>
              <p className="text-white font-serif text-lg">{consultant.name}</p>
              <p className="text-neutral-500 text-xs">{consultant.role}</p>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.2 }} className="space-y-4 text-neutral-400 leading-relaxed">
            {data.narrativeParagraphs.map((p, i) => (
              <p key={i} className={i === 0 ? "text-base text-white/80" : "text-sm"}>
                {p}
              </p>
            ))}
          </motion.div>

          {data.highlights.length > 0 && (
            <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.3 }} className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
              {data.highlights.map((h, i) => (
                <div key={i}>
                  <div className="text-3xl font-serif text-white mb-1">{h.value}</div>
                  <div className="text-sm font-bold text-neutral-400 uppercase tracking-widest">{h.label}</div>
                </div>
              ))}
            </motion.div>
          )}

          <ContentNote status={data.status} title="Highlight stats">
            Are these numbers accurate? Are there other metrics you'd rather showcase here?
          </ContentNote>

          {/* Career Timeline */}
          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="pt-6 border-t border-white/10">
            <h3 className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-4 uppercase">Career Timeline</h3>
            <div className="space-y-3">
              {data.careerPrimary.map((item, i) => (
                <div key={i} className="flex flex-col gap-1 text-sm">
                  <span className="text-neutral-500">{item.period}</span>
                  <div>
                    <span className="text-white">{item.role}</span>
                    <span className="text-neutral-500"> · {item.company}</span>
                  </div>
                </div>
              ))}

              <AnimatePresence>
                {showEarlierRoles && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="space-y-3 overflow-hidden">
                    {data.careerEarlier.map((item, i) => (
                      <div key={i} className="flex flex-col gap-1 text-sm">
                        <span className="text-neutral-500">{item.period}</span>
                        <div>
                          <span className="text-neutral-300">{item.role}</span>
                          <span className="text-neutral-500"> · {item.company}</span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {data.careerEarlier.length > 0 && (
                <button
                  onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                  className="flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-200 transition-colors mt-2 py-2 cursor-pointer"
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
          </motion.div>

          {/* Credentials */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 uppercase">Education</h3>
            {data.credentials.map((cred, i) => (
              <div key={i} className="text-sm leading-relaxed">
                <span className="text-indigo-400/70 uppercase tracking-wider">{cred.type}:</span>
                <span className="text-neutral-300 ml-1.5">{cred.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

