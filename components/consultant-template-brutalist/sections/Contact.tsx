"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote, brutalSlow, SectionIndex, MarqueeText } from "../shared";
import { getContactNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ContactProps {
  data: ContactData;
}

export function Contact({ data }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="contact" ref={ref} className="py-32 sm:py-40 bg-black text-white overflow-hidden">
      {/* Marquee */}
      <div className="mb-20 overflow-hidden">
        <MarqueeText text="Let's work together" speed={40} dark />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 sm:px-10 lg:px-16 text-center">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Contact")}
            dark
          />
        </div>

        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={brutalSlow}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <SectionIndex index="09" dark />
          <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-white/50">
            {data.label}
          </span>
        </motion.div>

        {/* Massive headline */}
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...brutalSlow, delay: 0.1 }}
          className="text-[clamp(48px,12vw,180px)] font-bold text-white leading-[0.9] tracking-[-0.04em] mb-4"
        >
          {data.headlineLine1}
        </motion.h2>
        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...brutalSlow, delay: 0.2 }}
          className="text-[clamp(48px,12vw,180px)] font-bold leading-[0.9] tracking-[-0.04em] mb-12"
          style={{ 
            WebkitTextStroke: '2px white',
            WebkitTextFillColor: 'transparent'
          }}
        >
          {data.headlineLine2}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...brutalSlow, delay: 0.3 }}
          className="text-[18px] sm:text-[21px] text-white/60 max-w-[600px] mx-auto leading-[1.6] mb-16 font-light"
        >
          {data.body}
        </motion.p>

        {/* Email needed notice */}
        {showNotes && !data.email && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...brutalSlow, delay: 0.4 }}
            className="inline-block p-6 border-2 border-amber-500 mb-12 text-left"
          >
            <div className="flex items-center gap-3 text-amber-400 mb-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="font-mono text-[13px] uppercase tracking-wider">Email will go here</span>
            </div>
            <p className="text-amber-400/70 text-[14px]">
              Once added, this becomes the primary call-to-action.
            </p>
          </motion.div>
        )}

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...brutalSlow, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {data.email ? (
            <a
              href={`mailto:${data.email}`}
              className="group inline-flex items-center gap-3 px-10 py-5 text-[14px] font-bold uppercase tracking-[0.15em] text-black bg-white hover:bg-white/90 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Send Email
            </a>
          ) : data.calendly ? (
            <a
              href={data.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-5 text-[14px] font-bold uppercase tracking-[0.15em] text-black bg-white hover:bg-white/90 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              Schedule Call
            </a>
          ) : data.linkedin ? (
            <a
              href={data.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-10 py-5 text-[14px] font-bold uppercase tracking-[0.15em] text-black bg-white hover:bg-white/90 transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
          ) : null}
        </motion.div>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ ...brutalSlow, delay: 0.6 }}
          className="font-mono text-[12px] uppercase tracking-wider text-white/40 mt-12"
        >
          {data.location}
          {data.availability && ` — ${data.availability}`}
        </motion.p>

        {(() => {
          const note = getContactNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title} dark>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} dark />
      </div>
    </section>
  );
}


