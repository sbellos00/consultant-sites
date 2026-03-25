"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ServicesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, ScrollReveal, appleSlow } from "../shared";
import { getServicesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ServicesProps {
  data: ServicesData;
  accentColor?: string;
}

export function Services({ data, accentColor = "#0071e3" }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section id="services" ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-[#f5f5f7]">
      <div className="max-w-[1200px] mx-auto">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Services")}
          />
        </div>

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
            className="text-[clamp(40px,6vw,80px)] font-bold text-[#1d1d1f] leading-[1.05] tracking-[-0.03em] mb-8"
          >
            {data.headline}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.2 }}
            className="text-[19px] sm:text-[21px] text-[#86868b] max-w-[600px] mx-auto leading-[1.5]"
          >
            {data.tagline}
          </motion.p>
        </div>

        {/* Services grid - Apple bento style */}
        <div className="grid lg:grid-cols-3 gap-5">
          {data.packages.map((pkg, i) => (
            <ScrollReveal key={pkg.name} delay={i * 0.1}>
              <div
                className={`relative rounded-[28px] p-8 sm:p-10 h-full flex flex-col transition-all duration-500 ${
                  pkg.highlight
                    ? "bg-[#1d1d1f] text-white lg:scale-105 lg:-my-4 shadow-2xl"
                    : "bg-white text-[#1d1d1f]"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 text-[11px] font-semibold tracking-wide uppercase text-white rounded-full" style={{ backgroundColor: accentColor }}>
                      Popular
                    </span>
                  </div>
                )}

                {/* Timeline badge */}
                <span
                  className={`inline-block self-start px-4 py-2 text-[12px] font-semibold tracking-wide uppercase rounded-full mb-8 ${
                    pkg.highlight
                      ? "bg-white/10 text-white/70"
                      : "bg-[#f5f5f7] text-[#86868b]"
                  }`}
                >
                  {pkg.timeline}
                </span>

                <h3
                  className={`text-[28px] sm:text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] mb-3 ${
                    pkg.highlight ? "text-white" : "text-[#1d1d1f]"
                  }`}
                >
                  {pkg.name}
                </h3>

                {/* Outcome - what changes for them */}
                {pkg.outcome && (
                  <p
                    className="text-[15px] font-medium leading-[1.4] mb-4"
                    style={{ color: accentColor }}
                  >
                    {pkg.outcome}
                  </p>
                )}

                <p
                  className={`text-[17px] leading-[1.5] mb-8 ${
                    pkg.highlight ? "text-white/70" : "text-[#86868b]"
                  }`}
                >
                  {pkg.description}
                </p>

                {/* Deliverables */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {pkg.deliverables.map((d, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <svg
                        className="w-5 h-5 shrink-0 mt-0.5"
                        style={{ color: accentColor }}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span
                        className={`text-[15px] leading-[1.5] ${
                          pkg.highlight ? "text-white/80" : "text-[#1d1d1f]"
                        }`}
                      >
                        {d}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contact"
                  className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[17px] font-normal rounded-full transition-all duration-300 ${
                    pkg.highlight
                      ? "bg-white text-[#1d1d1f] hover:bg-white/90"
                      : "bg-[#1d1d1f] text-white hover:bg-[#2d2d2f]"
                  }`}
                >
                  Get started
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
              </div>
            </ScrollReveal>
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
