"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ProcessData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, Sparkle } from "../shared";
import { getProcessNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ProcessProps {
  data: ProcessData;
  accentColor?: string;
}

export function Process({ data, accentColor = "#A28F7A" }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const secondaryColor = "#E9DCCB";

  // Playful, hand-drawn style icons for each step
  const stepIcons = [
    // Discovery - magnifying glass with sparkle
    <svg key="1" width="36" height="36" viewBox="0 0 24 24" fill="none">
      <circle cx="10" cy="10" r="6" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
      <path d="M14.5 14.5L20 20" stroke={accentColor} strokeWidth="2" strokeLinecap="round" />
      <path d="M7 7l2 2" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" />
      <circle cx="18" cy="5" r="1.5" fill={secondaryColor} />
    </svg>,
    // Strategy - lightbulb with rays
    <svg key="2" width="36" height="36" viewBox="0 0 24 24" fill="none">
      <path d="M9 21h6M12 3a6 6 0 0 0-4 10.5V17h8v-3.5A6 6 0 0 0 12 3z" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 3V1M4.22 4.22l1.42 1.42M1 12h2M4.22 19.78l1.42-1.42M22 12h-2M19.78 4.22l-1.42 1.42" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" />
    </svg>,
    // Implementation - rocket launching
    <svg key="3" width="36" height="36" viewBox="0 0 24 24" fill="none">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" stroke={secondaryColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" stroke={accentColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>,
    // Support - heart with hands
    <svg key="4" width="36" height="36" viewBox="0 0 24 24" fill="none">
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" stroke={accentColor} strokeWidth="2" fill={`${accentColor}20`} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="19" cy="5" r="1.5" fill={secondaryColor} />
      <circle cx="5" cy="18" r="1" fill={secondaryColor} />
    </svg>,
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-[#FDF8F3] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-32 right-16 opacity-40">
        <Sparkle color={secondaryColor} size={24} />
      </div>
      <div className="absolute bottom-40 left-20 opacity-30">
        <Sparkle color={accentColor} size={16} />
      </div>
      <div
        className="absolute -bottom-48 -left-48 w-96 h-96 rounded-full opacity-5"
        style={{ backgroundColor: accentColor }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Process")}
          />
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-6"
            style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
          >
            {data.label}
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 mb-6 leading-tight">
            {data.headline}
          </h2>
          <p className="text-lg text-stone-600">
            A proven approach that gets results — every time.
          </p>
        </motion.div>

        {/* Process Journey */}
        <div className="relative">
          {/* Connecting dotted line - desktop */}
          <div className="hidden lg:block absolute top-24 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-0.5 z-0">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full origin-left"
              style={{
                backgroundImage: `repeating-linear-gradient(90deg, ${accentColor}40 0, ${accentColor}40 8px, transparent 8px, transparent 16px)`
              }}
            />
          </div>

          <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
            {data.steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.15 }}
                className="relative"
              >
                {/* Card */}
                <div className="relative group">
                  {/* Playful background offset */}
                  <motion.div
                    className="absolute inset-0 rounded-3xl transition-transform duration-300 group-hover:rotate-2"
                    style={{ backgroundColor: i % 2 === 0 ? `${secondaryColor}40` : `${accentColor}20` }}
                  />

                  <div className="relative bg-white rounded-3xl p-6 shadow-lg shadow-stone-200/50 border border-stone-100 transition-transform duration-300 group-hover:-translate-y-1">
                    {/* Step number - organic blob style */}
                    <div className="relative mb-6 flex justify-center">
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        className="relative"
                      >
                        {/* Blob background */}
                        <svg width="72" height="72" viewBox="0 0 72 72" className="absolute -inset-1">
                          <path
                            d="M36 8c12 0 22 4 26 12s4 20-2 28-16 16-28 14-20-10-22-22 4-24 14-28c4-2 8-4 12-4z"
                            fill={accentColor}
                          />
                        </svg>
                        {/* Number */}
                        <div className="relative w-[70px] h-[70px] flex items-center justify-center">
                          <span 
                            className="text-xl text-white -mt-2" 
                            style={{ 
                              fontFamily: '"Caveat", cursive',
                              fontWeight: 700,
                              textShadow: '0 2px 4px rgba(0,0,0,0.1)' 
                            }}
                          >
                            {step.num}
                          </span>
                        </div>
                      </motion.div>
                    </div>

                    {/* Icon */}
                    <div className="flex justify-center mb-4">
                      <div
                        className="w-16 h-16 rounded-2xl flex items-center justify-center"
                        style={{ backgroundColor: `${accentColor}08` }}
                      >
                        {stepIcons[i] || stepIcons[0]}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-stone-800 text-center mb-3">
                      {step.title}
                    </h3>
                    <p className="text-stone-600 text-center text-sm leading-relaxed mb-4">
                      {step.description}
                    </p>

                    {/* Duration & Output */}
                    <div className="flex flex-col gap-2 pt-4 border-t border-stone-100">
                      {step.duration && (
                        <div className="flex items-center justify-center gap-2 text-sm">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={accentColor} strokeWidth="2" strokeLinecap="round">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M12 6v6l4 2" />
                          </svg>
                          <span className="text-stone-600 font-medium">{step.duration}</span>
                        </div>
                      )}
                      {step.output && (
                        <div
                          className="text-center px-4 py-2 rounded-full text-sm font-semibold mx-auto"
                          style={{ backgroundColor: `${secondaryColor}30`, color: "#3D3938" }}
                        >
                          {step.output}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Arrow connector - mobile */}
                {i < data.steps.length - 1 && (
                  <div className="flex justify-center py-4 lg:hidden">
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: 0.4 + i * 0.15 }}
                    >
                      <svg width="24" height="32" viewBox="0 0 24 32" fill="none">
                        <path
                          d="M12 0v24M6 18l6 8 6-8"
                          stroke={accentColor}
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="4 4"
                        />
                      </svg>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full text-base font-semibold text-white shadow-lg transition-all"
            style={{
              backgroundColor: accentColor,
              boxShadow: `0 8px 24px ${accentColor}30`
            }}
          >
            Start Your Journey
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.a>
        </motion.div>

        {(() => {
          const note = getProcessNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title}>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
        <MetaNote meta={data._meta} status={data.status} onDark />
      </div>
    </section>
  );
}
