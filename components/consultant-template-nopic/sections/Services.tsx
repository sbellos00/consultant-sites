"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ServicesData } from "@/lib/consultant-template/types";
import { getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, fadeUp, stagger, usePreviewMode } from "../shared";

interface ServicesProps {
  data: ServicesData;
  accentColor?: string;
}

export function Services({ data, accentColor = "#1a1a1a" }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Services")} />
        </div>

        {/* Large section label */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <h2 className="text-6xl sm:text-7xl md:text-8xl font-bold text-neutral-200 tracking-tight uppercase">
            Services
          </h2>
          <p className="text-neutral-500 text-lg mt-4 max-w-2xl">{data.tagline}</p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {data.packages.map((pkg, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className={`p-8 rounded-xl border transition-all ${
                pkg.highlight
                  ? "bg-neutral-950 text-white border-neutral-800"
                  : "bg-neutral-50 border-neutral-200"
              }`}
            >
              {pkg.timeline && (
                <span className={`inline-block text-xs font-medium tracking-widest uppercase mb-4 ${
                  pkg.highlight ? "text-neutral-400" : "text-neutral-500"
                }`}>
                  {pkg.timeline}
                </span>
              )}
              <h3 className={`text-xl font-bold mb-3 ${pkg.highlight ? "text-white" : "text-neutral-900"}`}>
                {pkg.name}
              </h3>
              <p className={`text-sm leading-relaxed mb-6 ${pkg.highlight ? "text-neutral-400" : "text-neutral-500"}`}>
                {pkg.description}
              </p>
              <ul className="space-y-2.5">
                {pkg.deliverables.map((d, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={pkg.highlight ? "#a3a3a3" : accentColor}
                      strokeWidth="2"
                      className="shrink-0 mt-0.5"
                    >
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                    <span className={pkg.highlight ? "text-neutral-300" : "text-neutral-700"}>{d}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {(() => {
          const noteMap = { ready: null, inferred: "AI-generated service packages", placeholder: "Placeholder — needs your input" };
          const note = noteMap[data.status];
          return note && showNotes ? (
            <ContentNote status={data.status} title="Services">
              {note}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} />
      </div>
    </section>
  );
}
