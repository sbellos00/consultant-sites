"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ServicesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, fadeUp, stagger } from "../shared";
import { getServicesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ServicesProps {
  data: ServicesData;
  accentColor?: string;
}

export function Services({ data, accentColor = "#2E5C55" }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="services" ref={ref} className="py-32 sm:py-40 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Services")}
          />
        </div>

        {/* Header - centered for visual breathing room */}
        <div className="text-center mb-20 sm:mb-24 max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-xs font-medium tracking-widest uppercase mb-6 block text-neutral-500"
          >
            {data.label}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-neutral-900 refined-heading mb-8"
          >
            {data.headline}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-neutral-600 font-sans leading-relaxed"
          >
            {data.tagline}
          </motion.p>
        </div>

        {/* Services - Vertical Card Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
        >
          {data.packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              variants={fadeUp}
              className="group flex flex-col p-8 sm:p-10 bg-[#FFFCF8] border border-neutral-200 hover:border-neutral-400 transition-all duration-300"
            >
              {/* Timeline badge */}
              <span className="inline-block self-start px-4 py-2 text-xs font-mono tracking-wide uppercase mb-8 bg-neutral-100 text-neutral-500 border border-neutral-200">
                {pkg.timeline}
              </span>

              <h3 className="text-2xl sm:text-3xl font-serif mb-4 text-neutral-900 group-hover:text-[#2E5C55] transition-colors">
                {pkg.name}
              </h3>

              <p className="text-base leading-relaxed mb-8 text-neutral-600">
                {pkg.description}
              </p>

              {/* Deliverables */}
              <ul className="space-y-4 mb-10 flex-grow">
                {pkg.deliverables.map((d, idx) => (
                  <li key={idx} className="flex items-start gap-4">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0 bg-neutral-300 group-hover:bg-[#2E5C55] transition-colors" />
                    <span className="text-base leading-relaxed text-neutral-700">
                      {d}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-3 px-6 py-4 text-sm font-medium tracking-wide uppercase transition-all duration-300 bg-neutral-900 text-white hover:bg-neutral-800"
              >
                Get started
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>
          ))}
        </motion.div>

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
