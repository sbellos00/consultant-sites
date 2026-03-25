"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactData } from "@/lib/consultant-template/types";
import { getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, fadeUp, usePreviewMode } from "../shared";

interface ContactProps {
  data: ContactData;
  accentColor?: string;
}

export function Contact({ data, accentColor = "#1a1a1a" }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 px-6 bg-neutral-950 text-white">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-4 flex justify-center">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Contact")} onDark />
        </div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-sm font-medium tracking-widest uppercase text-neutral-500 mb-6"
        >
          {data.label}
        </motion.p>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6"
        >
          {data.headlineLine1}
          {data.headlineLine2 && <><br />{data.headlineLine2}</>}
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-neutral-400 text-lg mb-10 max-w-xl mx-auto leading-relaxed"
        >
          {data.body}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="px-8 py-3.5 text-sm font-semibold bg-white text-neutral-900 rounded-full hover:bg-neutral-200 transition-colors"
            >
              Email Me
            </a>
          )}
          {data.calendly && (
            <a
              href={data.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 text-sm font-semibold rounded-full border border-neutral-600 text-white hover:bg-neutral-800 transition-colors"
            >
              Schedule a Call
            </a>
          )}
          {data.linkedin && (
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 text-sm font-semibold rounded-full border border-neutral-600 text-white hover:bg-neutral-800 transition-colors"
            >
              LinkedIn
            </a>
          )}
        </motion.div>

        {/* Location & Availability */}
        {(data.location || data.availability) && (
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="mt-10 text-sm text-neutral-500 space-y-1"
          >
            {data.location && <p>{data.location}</p>}
            {data.availability && <p>{data.availability}</p>}
          </motion.div>
        )}

        {(() => {
          const noteMap = { ready: null, inferred: "AI-generated contact section", placeholder: "Placeholder — needs your input" };
          const note = noteMap[data.status];
          return note && showNotes ? (
            <ContentNote status={data.status} title="Contact" onDark>
              {note}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} onDark />
      </div>
    </section>
  );
}
