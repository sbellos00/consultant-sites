"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactData } from "@/lib/consultant-template/types";
import { getContactNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote } from "../shared";

interface ContactProps {
  data: ContactData;
  accentColor?: string;
}

export function Contact({ data, accentColor = "#292524" }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 px-6 bg-amber-50/50">
      <div className="max-w-3xl mx-auto text-center">
        <div className="mb-4 flex justify-center">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Contact")}
          />
        </div>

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
          className="text-4xl md:text-5xl font-medium text-stone-800 mb-6 tracking-tight"
        >
          {data.headlineLine1}
          <br />
          {data.headlineLine2}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-stone-600 text-lg mb-10 max-w-xl mx-auto leading-relaxed"
        >
          {data.body}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-white rounded-full transition-all hover:opacity-90"
              style={{ backgroundColor: accentColor }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              Send Email
            </a>
          )}

          {data.calendly && (
            <a
              href={data.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-stone-800 bg-stone-500/10 rounded-full border border-stone-300/40 transition-all hover:bg-stone-500/20"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Schedule a Call
            </a>
          )}

          {data.linkedin && (
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-medium text-stone-800 bg-stone-500/10 rounded-full border border-stone-300/40 transition-all hover:bg-stone-500/20"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              LinkedIn
            </a>
          )}
        </motion.div>

        {(() => {
          const note = getContactNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title}>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} />

        {data.location && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-stone-500 text-sm mt-10"
          >
            Based in {data.location}
            {data.availability && ` · ${data.availability}`}
          </motion.p>
        )}
      </div>
    </section>
  );
}
