"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ServicesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, ScrollReveal, brutalSlow, SectionIndex } from "../shared";
import { getServicesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ServicesProps {
  data: ServicesData;
}

export function Services({ data }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section id="services" ref={ref} className="py-20 sm:py-32 lg:py-40 bg-white border-y-2 border-black">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Services")}
          />
        </div>

        {/* Section header */}
        <div className="grid lg:grid-cols-12 gap-8 mb-12 sm:mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={brutalSlow}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-4 mb-6">
              <SectionIndex index="03" />
              <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-black/50">
                {data.label}
              </span>
            </div>
            <h2 className="text-[clamp(28px,6vw,80px)] font-bold text-black leading-[0.95] tracking-[-0.03em]">
              {data.headline}
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...brutalSlow, delay: 0.2 }}
            className="lg:col-span-4 lg:col-start-9 lg:flex lg:items-end"
          >
            <p className="text-[18px] text-black/60 leading-[1.6] font-light">
              {data.tagline}
            </p>
          </motion.div>
        </div>

        {/* Services grid - Full-width cards */}
        <div className="grid lg:grid-cols-3 gap-px border-2 border-black">
          {data.packages.map((pkg, i) => (
            <ScrollReveal key={pkg.name} delay={i * 0.1}>
              <div
                className={`relative h-full flex flex-col transition-all duration-300 border-r border-b border-black last:border-r-0 ${
                  pkg.highlight
                    ? "bg-black text-white"
                    : "bg-white text-black hover:bg-zinc-100"
                }`}
              >
                {pkg.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-white" />
                )}

                <div className="p-8 sm:p-10 flex flex-col h-full">
                  {/* Timeline badge */}
                  <div className="flex items-center justify-between mb-8">
                    <span
                      className={`inline-block px-4 py-2 text-[11px] font-mono uppercase tracking-wider border ${
                        pkg.highlight
                          ? "border-white/30 text-white/70"
                          : "border-black/20 text-black/50"
                      }`}
                    >
                      {pkg.timeline}
                    </span>
                    {pkg.highlight && (
                      <span className="text-[11px] font-mono uppercase tracking-wider text-white/50">
                        Popular
                      </span>
                    )}
                  </div>

                  <h3 className="text-[28px] sm:text-[32px] font-bold leading-[1.1] tracking-tight mb-4">
                    {pkg.name}
                  </h3>

                  <p className={`text-[16px] leading-[1.6] mb-8 ${
                    pkg.highlight ? "text-white/60" : "text-black/60"
                  }`}>
                    {pkg.description}
                  </p>

                  {/* Deliverables */}
                  <ul className="space-y-4 mb-10 flex-grow">
                    {pkg.deliverables.map((d, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <span className={`font-mono text-[11px] mt-1 ${
                          pkg.highlight ? "text-white/40" : "text-black/30"
                        }`}>
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className={`text-[15px] leading-[1.5] ${
                          pkg.highlight ? "text-white/80" : "text-black/80"
                        }`}>
                          {d}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <a
                    href="#contact"
                    className={`group inline-flex items-center justify-center gap-3 px-6 py-4 text-[12px] font-bold uppercase tracking-[0.15em] transition-all ${
                      pkg.highlight
                        ? "bg-white text-black hover:bg-white/90"
                        : "bg-black text-white hover:bg-black/80"
                    }`}
                  >
                    Get started
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                </div>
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


