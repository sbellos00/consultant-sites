"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ServicesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote } from "../shared";
import { getServicesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ServicesProps {
  data: ServicesData;
  accentColor?: string;
}

export function Services({ data, accentColor = "#18181b" }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-zinc-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Services")}
            onDark
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              className="text-sm font-medium tracking-widest uppercase mb-4 block"
              style={{ color: accentColor }}
            >
              {data.label}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              className="text-3xl md:text-4xl font-medium text-white tracking-tight"
            >
              {data.headline}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 max-w-sm md:text-right"
          >
            {data.tagline}
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {data.packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`rounded-2xl p-8 flex flex-col h-full ${
                pkg.highlight
                  ? "text-white"
                  : "bg-zinc-800/50 text-white border border-zinc-700/50"
              }`}
              style={pkg.highlight ? { backgroundColor: accentColor } : {}}
            >
              <div className="mb-auto">
                <span
                  className={`inline-block px-3 py-1 text-xs font-medium tracking-wider uppercase rounded-full mb-6 ${
                    pkg.highlight ? "bg-white/20 text-white" : "text-white"
                  }`}
                  style={!pkg.highlight ? { backgroundColor: accentColor } : {}}
                >
                  {pkg.timeline}
                </span>
                <h3 className="text-2xl font-medium mb-4">{pkg.name}</h3>
                <p className={`mb-8 leading-relaxed ${pkg.highlight ? "text-white/80" : "text-zinc-400"}`}>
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
                        className={`shrink-0 mt-0.5 ${pkg.highlight ? "text-white/60" : "text-zinc-500"}`}
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      <span className={pkg.highlight ? "text-white/90" : "text-zinc-300"}>{d}</span>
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
            <ContentNote status={data.status} title={note.title} onDark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} onDark />
      </div>
    </section>
  );
}
