"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, usePreviewMode, Sparkle } from "../shared";
import { getContactNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ContactProps {
  data: ContactData;
  accentColor?: string;
}

export function Contact({ data, accentColor = "#A28F7A" }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();
  const secondaryColor = "#E9DCCB";

  return (
    <section id="contact" ref={ref} className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-16 opacity-40">
        <Sparkle color={secondaryColor} size={20} />
      </div>
      <div className="absolute bottom-24 right-20 opacity-30">
        <Sparkle color={accentColor} size={16} />
      </div>
      <div
        className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
        style={{ backgroundColor: accentColor }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        <div className="mb-4 flex justify-center">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Contact")}
          />
        </div>

        {/* Label */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
          style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
        >
          {data.label}
        </motion.span>

        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-6 leading-tight"
        >
          {data.headlineLine1}
          <br />
          <span style={{ color: accentColor }}>{data.headlineLine2}</span>
        </motion.h2>

        {/* Body */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2 }}
          className="text-lg text-stone-600 mb-10 max-w-xl mx-auto leading-relaxed"
        >
          {data.body}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          {data.email && (
            <motion.a
              href={`mailto:${data.email}`}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-white shadow-lg shadow-stone-300/30 transition-all"
              style={{ backgroundColor: accentColor }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <path d="M22 6l-10 7L2 6" />
              </svg>
              Send Email
            </motion.a>
          )}

          {data.calendly && (
            <motion.a
              href={data.calendly}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-stone-700 bg-[#FDF8F3] border-2 border-stone-200 hover:border-stone-300 transition-all"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Schedule a Call
            </motion.a>
          )}

          {data.linkedin && (
            <motion.a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-base font-semibold text-stone-700 bg-[#FDF8F3] border-2 border-stone-200 hover:border-stone-300 transition-all"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
              LinkedIn
            </motion.a>
          )}
        </motion.div>

        {/* Email placeholder notice */}
        {showNotes && !data.email && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="mt-8 p-4 rounded-2xl border border-dashed border-amber-400/50 bg-amber-50 text-amber-700"
          >
            <p className="font-medium">Email address will go here</p>
            <p className="text-sm text-amber-600 mt-1">Add your email to enable the contact button.</p>
          </motion.div>
        )}

        {(() => {
          const note = getContactNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title}>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} />

        {/* Location */}
        {data.location && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="text-stone-500 text-sm mt-12"
          >
            Based in {data.location}
            {data.availability && ` · ${data.availability}`}
          </motion.p>
        )}
      </div>
    </section>
  );
}
