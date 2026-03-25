"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus, ContentNote, MetaNote, appleSlow } from "../shared";
import { getContactNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ContactProps {
  data: ContactData;
  accentColor?: string;
}

export function Contact({ data, accentColor = "#0071e3" }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="contact" ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-[#f5f5f7]">
      <div className="max-w-[1000px] mx-auto text-center">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Contact")}
          />
        </div>

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={appleSlow}
          className="text-[12px] font-semibold tracking-[0.1em] text-[#6e6e73] uppercase mb-8"
        >
          {data.label}
        </motion.p>

        {/* Massive headline - Apple style */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...appleSlow, delay: 0.1 }}
          className="text-[clamp(48px,10vw,120px)] font-bold text-[#1d1d1f] leading-[0.95] tracking-[-0.04em] mb-8"
        >
          {data.headlineLine1}
          <br />
          <span className="bg-clip-text text-transparent" style={{ backgroundImage: `linear-gradient(to right, ${accentColor}, ${accentColor}cc)` }}>
            {data.headlineLine2}
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...appleSlow, delay: 0.2 }}
          className="text-[19px] sm:text-[21px] text-[#86868b] max-w-[600px] mx-auto leading-[1.5] mb-12"
        >
          {data.body}
        </motion.p>

        {/* Email needed notice */}
        {showNotes && !data.email && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.3 }}
            className="inline-block p-6 bg-amber-50 border border-amber-200 rounded-[20px] mb-10 text-left"
          >
            <div className="flex items-center gap-3 text-amber-700 mb-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="font-semibold text-[15px]">Email will go here</span>
            </div>
            <p className="text-amber-600 text-[14px]">
              Once added, this becomes the primary call-to-action.
            </p>
          </motion.div>
        )}

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ ...appleSlow, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {/* Primary CTA - prioritize email, then phone, then calendly, then linkedin */}
          {data.email ? (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-3 px-8 py-4 text-[17px] font-normal text-white bg-[#1d1d1f] hover:bg-[#2d2d2f] rounded-full transition-all duration-300"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Send an Email
            </a>
          ) : data.phone ? (
            <a
              href={`tel:${data.phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-3 px-8 py-4 text-[17px] font-normal text-white bg-[#1d1d1f] hover:bg-[#2d2d2f] rounded-full transition-all duration-300"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call {data.phone}
            </a>
          ) : data.calendly ? (
            <a
              href={data.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 text-[17px] font-normal text-white bg-[#1d1d1f] hover:bg-[#2d2d2f] rounded-full transition-all duration-300"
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
              className="inline-flex items-center gap-3 px-8 py-4 text-[17px] font-normal text-white bg-[#1d1d1f] hover:bg-[#2d2d2f] rounded-full transition-all duration-300"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Connect on LinkedIn
            </a>
          ) : null}

          {/* Secondary CTA - show phone if email is primary */}
          {data.email && data.phone && (
            <a
              href={`tel:${data.phone.replace(/[^+\d]/g, "")}`}
              className="inline-flex items-center gap-3 px-8 py-4 text-[17px] font-normal text-[#1d1d1f] bg-white border border-[#d2d2d7] hover:bg-[#f5f5f7] rounded-full transition-all duration-300"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              {data.phone}
            </a>
          )}
        </motion.div>

        {/* Location */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ ...appleSlow, delay: 0.5 }}
          className="text-[14px] text-[#86868b] mt-8"
        >
          {data.location}
          {data.availability && ` • ${data.availability}`}
        </motion.p>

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
