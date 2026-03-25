"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { TestimonialsData } from "@/lib/consultant-template/types";
import { getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote, fadeUp, stagger, usePreviewMode } from "../shared";

interface TestimonialsProps {
  data: TestimonialsData;
  accentColor?: string;
}

export function Testimonials({ data, accentColor = "#1a1a1a" }: TestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const { showNotes } = usePreviewMode();

  const testimonials = data.testimonials.slice(0, 4);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus status={data.status} note={getSectionStatusNote(data.status, "Testimonials")} />
        </div>

        <motion.h2
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-3xl sm:text-4xl font-bold text-neutral-900 tracking-tight mb-4"
        >
          {data.headline}
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-neutral-500 text-lg mb-16 max-w-2xl"
        >
          {data.label}
        </motion.p>

        <motion.div
          variants={stagger}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-6"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              className="p-8 rounded-xl bg-neutral-50 border border-neutral-200"
            >
              {/* Quote mark */}
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="mb-4">
                <path
                  d="M11 7H7a4 4 0 0 0-4 4v1a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2H4.46A4 4 0 0 1 7 7h4z M21 7h-4a4 4 0 0 0-4 4v1a3 3 0 0 0 3 3h1a2 2 0 0 0 2-2v-1a2 2 0 0 0-2-2h-2.54A4 4 0 0 1 17 7h4z"
                  fill="#d4d4d4"
                />
              </svg>
              <p className="text-neutral-700 leading-relaxed mb-6">{t.quote}</p>
              <div>
                <p className="font-semibold text-neutral-900 text-sm">{t.author}</p>
                <p className="text-neutral-500 text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {data.totalLinkedInCount && data.totalLinkedInCount > testimonials.length && (
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="text-center text-neutral-400 text-sm mt-8"
          >
            Showing {testimonials.length} of {data.totalLinkedInCount} recommendations
          </motion.p>
        )}

        {(() => {
          const noteMap = { ready: null, inferred: "From LinkedIn recommendations", placeholder: "Placeholder testimonials" };
          const note = noteMap[data.status];
          return note && showNotes ? (
            <ContentNote status={data.status} title="Testimonials">
              {note}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} />
      </div>
    </section>
  );
}
