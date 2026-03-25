"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { ProcessData } from "@/lib/consultant-template/types";
import { getProcessNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";
import { SectionStatus, ContentNote, MetaNote } from "../shared";

interface ProcessProps {
  data: ProcessData;
  accentColor?: string;
}

export function Process({ data, accentColor = "#c45d35" }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section ref={ref} className="py-20 sm:py-28 md:py-36 px-4 sm:px-6 md:px-12 bg-[#faf7f2]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Process")}
          />
        </div>

        <div className="text-center mb-16">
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
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            className="text-3xl sm:text-4xl md:text-5xl font-serif text-stone-800"
          >
            {data.headline}
          </motion.h2>
        </div>

        {/* Timeline navigation */}
        <div className="relative mb-12">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-stone-200 -translate-y-1/2 hidden md:block" />
          <motion.div
            className="absolute top-1/2 left-0 h-px -translate-y-1/2 hidden md:block"
            style={{ backgroundColor: accentColor }}
            initial={{ width: 0 }}
            animate={{ width: `${((activeStep + 1) / data.steps.length) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
          <div className="flex justify-between md:justify-around gap-2 md:gap-0">
            {data.steps.map((step, i) => (
              <motion.button
                key={step.num}
                onClick={() => setActiveStep(i)}
                className="relative z-10 flex flex-col items-center cursor-pointer group"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    i <= activeStep ? "text-white" : "bg-white text-stone-400 border-2 border-stone-200"
                  }`}
                  style={i <= activeStep ? { backgroundColor: accentColor } : {}}
                >
                  {step.num}
                </div>
                <span
                  className={`mt-3 text-sm font-medium hidden md:block transition-colors ${
                    i === activeStep ? "text-stone-800" : "text-stone-400"
                  }`}
                >
                  {step.title}
                </span>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Content panel */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone-100">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 gap-8 md:gap-12"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-5xl font-serif" style={{ color: accentColor }}>
                    {data.steps[activeStep].num}
                  </span>
                  <div className="h-px flex-1 bg-stone-100" />
                </div>
                <h3 className="text-3xl font-serif text-stone-800 mb-4">{data.steps[activeStep].title}</h3>
                <p className="text-stone-600 text-lg leading-relaxed">{data.steps[activeStep].description}</p>
              </div>

              {data.steps[activeStep].duration && (
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: "Duration", value: data.steps[activeStep].duration },
                    { label: "Focus", value: data.steps[activeStep].focus },
                    { label: "Output", value: data.steps[activeStep].output },
                  ]
                    .filter((item) => item.value)
                    .map((item) => (
                      <div key={item.label} className="text-center p-4 bg-stone-50 rounded-xl">
                        <div className="text-xs text-stone-400 uppercase tracking-wider mb-2">{item.label}</div>
                        <div className="text-stone-800 font-medium">{item.value}</div>
                      </div>
                    ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              disabled={activeStep === 0}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                activeStep === 0 ? "border-stone-200 text-stone-300" : "border-stone-300 text-stone-500 hover:border-stone-400"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setActiveStep((prev) => Math.min(data.steps.length - 1, prev + 1))}
              disabled={activeStep === data.steps.length - 1}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                activeStep === data.steps.length - 1
                  ? "border-stone-200 text-stone-300"
                  : "border-stone-300 text-stone-500 hover:border-stone-400"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {(() => {
          const note = getProcessNote(data);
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

