"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactData } from "@/lib/consultant-template/types";
import { getContactNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote } from "../shared";

interface ContactProps {
  data: ContactData;
  accentColor?: string;
}

export function Contact({ data, accentColor = "#c45d35" }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="contact" ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-[#faf7f2] relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
          style={{ backgroundColor: accentColor, filter: "blur(100px)" }}
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-amber-200/30 blur-[100px]"
          animate={{ scale: [1.2, 1, 1.2] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="mb-8">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Contact")} />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: accentColor }}>
            {data.label}
          </span>
          <div className="w-8 h-px" style={{ backgroundColor: accentColor }} />
        </motion.div>

        <motion.h2
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-stone-800 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {data.headlineLine1}
          <br />
          <span className="italic" style={{ color: accentColor }}>
            {data.headlineLine2}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3 }}
          className="text-stone-600 text-lg max-w-xl mx-auto mb-10"
        >
          {data.body}
        </motion.p>

        {/* Email needed notice */}
        {showNotes && !data.email && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="inline-block p-6 bg-amber-50 border border-amber-200 rounded-2xl mb-10 text-left"
          >
            <div className="flex items-center gap-3 text-amber-700 mb-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="font-medium">Email address will go here</span>
            </div>
            <p className="text-amber-600 text-sm">Once we have your preferred contact email, this becomes the primary CTA.</p>
          </motion.div>
        )}

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="space-y-6"
        >
          {data.email ? (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-3 px-8 py-4 text-white rounded-full font-medium text-lg transition-all hover:shadow-lg"
              style={{ backgroundColor: accentColor }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Send an Email
            </a>
          ) : data.calendly ? (
            <a
              href={data.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-white rounded-full font-medium text-lg transition-all hover:shadow-lg"
              style={{ backgroundColor: accentColor }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Schedule a Call
            </a>
          ) : data.linkedin ? (
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-white rounded-full font-medium text-lg transition-all hover:shadow-lg"
              style={{ backgroundColor: accentColor }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Connect on LinkedIn
            </a>
          ) : null}

          <p className="text-stone-500">
            {data.location}
            {data.availability && ` · ${data.availability}`}
          </p>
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
      </div>
    </section>
  );
}

