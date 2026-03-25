"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { ProcessData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, brutalSlow, SectionIndex } from "../shared";
import { getProcessNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ProcessProps {
  data: ProcessData;
}

export function Process({ data }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [activeStep, setActiveStep] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  return (
    <section id="process" ref={ref} className="py-20 sm:py-32 lg:py-40 bg-[#FAFAFA]">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Process")}
          />
        </div>

        {/* Section header */}
        <div className="mb-12 sm:mb-20 lg:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={brutalSlow}
            className="max-w-[800px]"
          >
            <div className="flex items-center gap-4 mb-6">
              <SectionIndex index="04" />
              <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-black/50">
                {data.label}
              </span>
            </div>
            <h2 className="text-[clamp(28px,6vw,80px)] font-bold text-black leading-[0.95] tracking-[-0.03em]">
              {data.headline}
            </h2>
          </motion.div>
        </div>

        {/* Mobile: Accordion view */}
        <div className="lg:hidden space-y-2">
          {data.steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ ...brutalSlow, delay: i * 0.1 }}
              className="border-2 border-black bg-white"
            >
              <button
                onClick={() => setOpenAccordion(openAccordion === i ? null : i)}
                className="w-full text-left p-5 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[12px] text-black/40">
                    {step.num}
                  </span>
                  <span className="text-[16px] font-bold text-black">
                    {step.title}
                  </span>
                </div>
                <motion.svg
                  animate={{ rotate: openAccordion === i ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="w-5 h-5 text-black/40"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </motion.svg>
              </button>

              <AnimatePresence>
                {openAccordion === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-2 border-t border-black/10">
                      <p className="text-[15px] text-black/60 leading-[1.6] mb-5">
                        {step.description}
                      </p>

                      {step.duration && (
                        <div className="grid grid-cols-1 gap-3">
                          {[
                            { label: "Duration", value: step.duration },
                            { label: "Focus", value: step.focus },
                            { label: "Output", value: step.output },
                          ]
                            .filter((item) => item.value)
                            .map((item) => (
                              <div
                                key={item.label}
                                className="flex items-center justify-between py-2 border-b border-black/10 last:border-0"
                              >
                                <span className="font-mono text-[10px] uppercase tracking-wider text-black/40">
                                  {item.label}
                                </span>
                                <span className="text-[14px] font-bold text-black">
                                  {item.value}
                                </span>
                              </div>
                            ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Desktop: Side-by-side view */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-16">
          {/* Left: Step navigation */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32 space-y-0">
              {data.steps.map((step, i) => (
                <motion.button
                  key={step.num}
                  onClick={() => setActiveStep(i)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ ...brutalSlow, delay: i * 0.1 }}
                  className={`w-full text-left py-6 border-b border-black/10 transition-all cursor-pointer group ${
                    i === activeStep ? "border-black" : "hover:border-black/30"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className={`font-mono text-[13px] transition-colors ${
                      i === activeStep ? "text-black" : "text-black/30"
                    }`}>
                      {step.num}
                    </span>
                    <span className={`text-[18px] font-bold tracking-tight transition-colors ${
                      i === activeStep ? "text-black" : "text-black/40 group-hover:text-black/60"
                    }`}>
                      {step.title}
                    </span>
                  </div>

                  {/* Progress indicator */}
                  <div className="mt-4 h-1 bg-black/10 overflow-hidden">
                    <motion.div
                      className="h-full bg-black"
                      initial={{ width: "0%" }}
                      animate={{ width: i === activeStep ? "100%" : "0%" }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Right: Step content */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -40 }}
                transition={brutalSlow}
                className="bg-white border-2 border-black p-16"
              >
                {/* Step header */}
                <div className="flex items-center justify-between mb-8">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-black/50">
                    Step {activeStep + 1} of {data.steps.length}
                  </span>
                  <span className="text-[64px] font-bold text-black/10 leading-none">
                    {data.steps[activeStep].num}
                  </span>
                </div>

                <h3 className="text-[40px] font-bold text-black leading-[1.1] tracking-tight mb-6">
                  {data.steps[activeStep].title}
                </h3>

                <p className="text-[18px] text-black/60 leading-[1.6] mb-10 max-w-[600px]">
                  {data.steps[activeStep].description}
                </p>

                {/* Details grid */}
                {data.steps[activeStep].duration && (
                  <div className="grid grid-cols-3 gap-1 bg-black/10">
                    {[
                      { label: "Duration", value: data.steps[activeStep].duration },
                      { label: "Focus", value: data.steps[activeStep].focus },
                      { label: "Output", value: data.steps[activeStep].output },
                    ]
                      .filter((item) => item.value)
                      .map((item) => (
                        <div
                          key={item.label}
                          className="bg-white p-6"
                        >
                          <span className="block font-mono text-[11px] uppercase tracking-wider text-black/40 mb-2">
                            {item.label}
                          </span>
                          <span className="text-[16px] font-bold text-black">
                            {item.value}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            <div className="flex justify-end gap-2 mt-6">
              <button
                onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                disabled={activeStep === 0}
                className={`w-12 h-12 border-2 border-black flex items-center justify-center transition-all ${
                  activeStep === 0
                    ? "opacity-30 cursor-not-allowed"
                    : "hover:bg-black hover:text-white cursor-pointer"
                }`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => setActiveStep(Math.min(data.steps.length - 1, activeStep + 1))}
                disabled={activeStep === data.steps.length - 1}
                className={`w-12 h-12 border-2 border-black flex items-center justify-center transition-all ${
                  activeStep === data.steps.length - 1
                    ? "opacity-30 cursor-not-allowed"
                    : "hover:bg-black hover:text-white cursor-pointer"
                }`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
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


