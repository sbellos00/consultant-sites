"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { QualifiersData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, brutalSlow, SectionIndex } from "../shared";
import { getQualifiersNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface QualifierProps {
  data: QualifiersData;
}

export function Qualifier({ data }: QualifierProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section ref={ref} className="py-20 sm:py-32 lg:py-40 bg-[#FAFAFA]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Qualifiers")}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left: Header - Sticky */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={brutalSlow}
            className="lg:sticky lg:top-32 lg:self-start"
          >
            <div className="flex items-center gap-4 mb-6">
              <SectionIndex index="02" />
              <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-black/50">
                {data.label}
              </span>
            </div>
            <h2 className="text-[clamp(26px,5vw,64px)] font-bold text-black leading-[1.05] tracking-[-0.02em] mb-8">
              {data.headline}
            </h2>
            <p className="text-[18px] text-black/60 leading-[1.6] font-light max-w-[480px]">
              {data.description}
            </p>
          </motion.div>

          {/* Right: Checklist - Stacked items */}
          <div className="space-y-0">
            {data.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ ...brutalSlow, delay: i * 0.1 + 0.2 }}
                className={`group flex items-start gap-6 py-8 ${
                  i !== data.items.length - 1 ? "border-b-2 border-black/10" : ""
                } hover:border-black/30 transition-colors`}
              >
                {/* Index number */}
                <span className="font-mono text-[13px] text-black/30 pt-1 w-8 shrink-0">
                  {String(i + 1).padStart(2, '0')}
                </span>

                {/* Check icon */}
                <div className="shrink-0 mt-1">
                  <motion.div
                    className="w-6 h-6 border-2 border-black flex items-center justify-center group-hover:bg-black transition-colors"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ ...brutalSlow, delay: i * 0.1 + 0.4 }}
                  >
                    <svg
                      className="w-3.5 h-3.5 text-black group-hover:text-white transition-colors"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                </div>

                {/* Text */}
                <p className="text-[18px] sm:text-[20px] text-black leading-[1.5] tracking-tight">
                  {item}
                </p>
              </motion.div>
            ))}

            {/* CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ ...brutalSlow, delay: 0.8 }}
              className="pt-12"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 text-[13px] font-bold uppercase tracking-[0.15em] text-black"
              >
                <span className="border-b-2 border-black group-hover:border-transparent transition-colors">
                  Sound like you?
                </span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </motion.div>

            {(() => {
              const note = getQualifiersNote(data);
              return note.show ? (
                <ContentNote status={data.status} title={note.title}>
                  {note.message}
                </ContentNote>
              ) : null;
            })()}
            <MetaNote meta={data._meta} status={data.status} />
          </div>
        </div>
      </div>
    </section>
  );
}


