"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, usePreviewMode } from "../shared";
import { getContactNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ContactProps {
  data: ContactData;
  accentColor?: string;
}

export function Contact({ data, accentColor = "#2E5C55" }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="contact" ref={ref} className="py-32 px-6 bg-neutral-900 text-[#FFFCF8]">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-8 flex justify-center">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Contact")}
            onDark
          />
        </div>

        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-xs font-medium tracking-widest uppercase mb-8 block text-neutral-500"
        >
          {data.label}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-5xl md:text-7xl font-serif font-light mb-12 tracking-tight leading-none"
        >
          <span className="italic block">{data.headlineLine1}</span>
          {data.headlineLine2}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-xl text-neutral-400 mb-16 max-w-2xl mx-auto leading-relaxed font-serif"
        >
          {data.body}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-3 px-8 py-4 text-lg font-serif italic border border-neutral-700 hover:bg-[#FFFCF8] hover:text-neutral-900 hover:border-[#FFFCF8] transition-all duration-300 rounded-full"
            >
              Send an Email
            </a>
          )}

          {data.calendly && (
            <a
              href={data.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-lg font-serif italic bg-[#2E5C55] text-white hover:bg-[#234a44] transition-colors rounded-full"
            >
              Schedule a Call
            </a>
          )}
        </motion.div>

        {showNotes && !data.email && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="mt-8 mx-auto max-w-md p-4 border border-dashed border-amber-500/40 bg-amber-500/10 rounded-lg text-amber-300 text-sm font-sans"
          >
            <p className="font-medium">Email address will go here</p>
            <p className="text-amber-400/70 mt-1">Add your email to enable the contact button.</p>
          </motion.div>
        )}

        {(() => {
          const note = getContactNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title} onDark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} onDark />

        {data.location && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-neutral-500 font-mono text-xs uppercase tracking-widest mt-24"
          >
            Based in {data.location}
          </motion.p>
        )}
      </div>
    </section>
  );
}
