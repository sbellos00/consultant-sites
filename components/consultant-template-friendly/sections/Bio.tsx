"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { BioData, ConsultantInfo } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, usePreviewMode, Sparkle } from "../shared";
import { getBioNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface BioProps {
  data: BioData;
  consultant: ConsultantInfo;
  accentColor?: string;
  heroHeadshot?: string;
}

export function Bio({ data, consultant, accentColor = "#A28F7A", heroHeadshot }: BioProps) {
  const displayPhoto = data.photo || heroHeadshot;
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [showEarlierRoles, setShowEarlierRoles] = useState(false);
  const { showNotes } = usePreviewMode();
  const secondaryColor = "#E9DCCB";

  return (
    <section id="about" ref={ref} className="py-16 md:py-24 lg:py-32 px-4 md:px-6 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 opacity-30 hidden md:block">
        <Sparkle color={accentColor} size={16} />
      </div>
      <div className="absolute bottom-24 right-16 opacity-40 hidden md:block">
        <Sparkle color={secondaryColor} size={18} />
      </div>

      <div className="max-w-6xl mx-auto overflow-hidden">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Bio")}
          />
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-16">
          {/* Left: Photo & Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            className="lg:col-span-2 overflow-hidden"
          >
            {/* Photo */}
            <div className="relative mb-8 mx-2 md:mx-0">
              <div
                className="absolute -inset-2 md:-inset-3 rounded-[32px] md:rounded-[40px] rotate-3 opacity-20"
                style={{ backgroundColor: accentColor }}
              />
              <div
                className="absolute -inset-2 md:-inset-3 rounded-[32px] md:rounded-[40px] -rotate-2 opacity-10"
                style={{ backgroundColor: secondaryColor }}
              />
              <div className="relative rounded-[24px] md:rounded-[32px] overflow-hidden shadow-xl">
                {displayPhoto ? (
                  <img
                    src={displayPhoto}
                    alt={consultant.name}
                    className="w-full aspect-[4/5] object-cover"
                  />
                ) : (
                  <div
                    className="w-full aspect-[4/5] flex items-center justify-center"
                    style={{ backgroundColor: `${accentColor}15` }}
                  >
                    <div className="text-center">
                      <span className="text-6xl font-bold" style={{ color: accentColor }}>
                        {consultant.name.split(" ").map(n => n[0]).join("")}
                      </span>
                      {showNotes && (
                        <p className="text-amber-600 text-sm font-medium mt-4">Photo will go here</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Photo fallback note */}
            {!data.photo && heroHeadshot && showNotes && (
              <p className="text-amber-600 text-sm font-medium mb-4 text-center">
                Using hero image — bio photo recommended
              </p>
            )}

            {/* Info Card */}
            <div className="bg-[#FDF8F3] rounded-3xl p-6">
              <h3 className="text-xl font-bold text-stone-800 mb-1">{consultant.name}</h3>
              <p className="text-stone-500 mb-6">{consultant.role}</p>

              {/* Career Timeline */}
              <div className="space-y-4 mb-6">
                {data.careerPrimary.map((item, i) => (
                  <div key={i} className="text-sm">
                    <span className="text-stone-400 block text-xs">{item.period}</span>
                    <span className="text-stone-800 font-medium">{item.role}</span>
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
                          <span className="text-stone-400 block text-xs">{item.period}</span>
                          <span className="text-stone-600">{item.role}</span>
                          <span className="text-stone-400"> · {item.company}</span>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>

                {data.careerEarlier.length > 0 && (
                  <button
                    onClick={() => setShowEarlierRoles(!showEarlierRoles)}
                    className="text-sm font-semibold flex items-center gap-1 cursor-pointer"
                    style={{ color: accentColor }}
                  >
                    {showEarlierRoles ? "Show less" : "Earlier roles"}
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`transition-transform ${showEarlierRoles ? "rotate-180" : ""}`}
                    >
                      <path d="M2 4l4 4 4-4" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Credentials */}
              <div className="pt-6 border-t border-stone-200 space-y-2">
                {data.credentials.map((cred, i) => (
                  <div key={i} className="text-sm">
                    <span className="text-stone-400">{cred.type}:</span>
                    <span className="text-stone-700 ml-1">{cred.detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Narrative */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <span
              className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
              style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
            >
              {data.label}
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-8 leading-tight">
              {data.headline}
            </h2>

            <div className="space-y-6 text-lg text-stone-600 leading-relaxed mb-12">
              {data.narrativeParagraphs.map((p, i) => (
                <p key={i} className={i === 0 ? "text-xl text-stone-700" : ""}>{p}</p>
              ))}
            </div>

            {/* Highlights */}
            {data.highlights.length > 0 && (
              <div className="grid sm:grid-cols-2 gap-6 p-6 bg-[#FDF8F3] rounded-3xl">
                {data.highlights.map((h, i) => (
                  <div key={i}>
                    <div className="text-4xl font-bold mb-1" style={{ color: accentColor }}>
                      {h.value}
                    </div>
                    <div className="text-xs font-semibold text-stone-500 uppercase tracking-wider mb-1">
                      {h.label}
                    </div>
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
