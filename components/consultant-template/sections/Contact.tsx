"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ContactData } from "@/lib/consultant-template/types";
import { usePreviewMode, SectionStatus } from "../shared";

interface ContactProps {
  data: ContactData;
}

export function Contact({ data }: ContactProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  return (
    <section id="contact" ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-white text-black">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-6 sm:mb-8">
          <SectionStatus status={data.status} note={data.status === "placeholder" ? "Just need your email to complete this section" : ""} onLight />
        </div>

        <motion.p
          className="text-sm font-bold tracking-[0.2em] text-neutral-500 mb-4 sm:mb-6 md:mb-8 uppercase"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1 }}
        >
          {data.label}
        </motion.p>
        <motion.h2
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
        >
          {data.headlineLine1}
          <br />
          <motion.span className="italic text-neutral-500" initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.4 }}>
            {data.headlineLine2}
          </motion.span>
        </motion.h2>

        <motion.p initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }} className="text-neutral-600 text-base sm:text-lg max-w-xl mx-auto mb-8 sm:mb-10 md:mb-12">
          {data.body}
        </motion.p>

        {/* Email needed notice - only show when notes visible and no email */}
        {showNotes && !data.email && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6 }}
            className="inline-block p-4 sm:p-6 bg-amber-50 border border-amber-200 rounded-lg mb-8 sm:mb-10 md:mb-12 text-left sm:text-center"
          >
            <div className="flex items-center gap-2 sm:gap-3 text-amber-700 mb-2 justify-start sm:justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-5 sm:h-5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="font-medium text-sm sm:text-base">Email address will go here</span>
            </div>
            <p className="text-amber-600 text-xs sm:text-sm">Once we have your preferred contact email, this becomes the primary CTA. A Calendly link is also a great option.</p>
          </motion.div>
        )}

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.7 }} className="space-y-4 sm:space-y-6">
          {data.email ? (
            <a
              href={`mailto:${data.email}`}
              className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors font-medium text-sm sm:text-base cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-5 sm:h-5">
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
              className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors font-medium text-sm sm:text-base cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="sm:w-5 sm:h-5">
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
              className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full transition-colors font-medium text-sm sm:text-base cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="sm:w-5 sm:h-5">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Connect on LinkedIn
            </a>
          ) : null}

          <p className="text-neutral-600 text-sm">
            {data.location}
            {data.availability && ` - ${data.availability}`}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

