"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ServicesData } from "@/lib/consultant-template/types";
import { getServicesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote } from "../shared";

interface ServicesProps {
  data: ServicesData;
  accentColor?: string;
}

export function Services({ data, accentColor = "#c45d35" }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Services")}
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
              <span className="text-sm font-medium tracking-widest uppercase" style={{ color: accentColor }}>
                {data.label}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-800"
            >
              {data.headline}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-stone-500 max-w-sm md:text-right"
          >
            {data.tagline}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {data.packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              className={`relative rounded-3xl p-8 flex flex-col h-full transition-all duration-300 ${
                pkg.highlight
                  ? "text-white shadow-xl"
                  : "bg-stone-50 text-stone-800 hover:shadow-lg border border-stone-100"
              }`}
              style={pkg.highlight ? { backgroundColor: accentColor } : {}}
            >
              <div className="mb-auto">
                <span
                  className={`inline-block px-4 py-1.5 text-xs font-bold tracking-wider uppercase rounded-full mb-6 ${
                    pkg.highlight ? "bg-white/20 text-white" : "text-white"
                  }`}
                  style={!pkg.highlight ? { backgroundColor: accentColor } : {}}
                >
                  {pkg.timeline}
                </span>
                <h3 className="text-2xl sm:text-3xl font-serif mb-4">{pkg.name}</h3>
                <p className={`mb-8 leading-relaxed ${pkg.highlight ? "text-white/80" : "text-stone-600"}`}>
                  {pkg.description}
                </p>
                <ul className="space-y-3">
                  {pkg.deliverables.map((d, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className={`shrink-0 mt-0.5 ${pkg.highlight ? "text-white/60" : "text-stone-400"}`}
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      <span className={pkg.highlight ? "text-white/90" : ""}>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {(() => {
          const note = getServicesNote(data);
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

