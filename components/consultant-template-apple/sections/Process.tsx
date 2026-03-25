"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { ProcessData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, appleSlow } from "../shared";
import { getProcessNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ProcessProps {
  data: ProcessData;
  accentColor?: string;
}

export function Process({ data, accentColor = "#0071e3" }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" ref={ref} className="py-32 sm:py-40 px-6 sm:px-12 lg:px-24 bg-white">
      <div className="max-w-[1200px] mx-auto">
        {/* Status */}
        <div className="mb-8">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Process")}
          />
        </div>

        {/* Section header */}
        <div className="text-center mb-20 sm:mb-28">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={appleSlow}
            className="text-[12px] font-semibold tracking-[0.1em] text-[#6e6e73] uppercase mb-6"
          >
            {data.label}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ ...appleSlow, delay: 0.1 }}
            className="text-[clamp(40px,6vw,80px)] font-bold text-[#1d1d1f] leading-[1.05] tracking-[-0.03em]"
          >
            {data.headline}
          </motion.h2>
        </div>

        {/* Process - Apple horizontal tabs on desktop, grid on mobile */}
        <div className="space-y-8">
          {/* Step indicators - grid on mobile, flex on desktop */}
          <div className="sm:flex sm:justify-center">
            <div className="grid grid-cols-2 gap-2 sm:flex sm:gap-3">
              {data.steps.map((step, i) => (
                <motion.button
                  key={step.num}
                  onClick={() => setActiveStep(i)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ ...appleSlow, delay: i * 0.05 }}
                  className={`relative px-4 sm:px-6 py-3 rounded-full text-[13px] sm:text-[14px] font-medium transition-all duration-300 cursor-pointer text-center ${
                    i === activeStep
                      ? "bg-[#1d1d1f] text-white"
                      : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed]"
                  }`}
                >
                  <span className="opacity-50 mr-1">{step.num}</span>
                  <span className="hidden sm:inline">{step.title}</span>
                  <span className="sm:hidden">{step.title.split(" ")[0]}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Step content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={appleSlow}
              className="bg-[#f5f5f7] rounded-[28px] p-8 sm:p-12 lg:p-16"
            >
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Left: Content */}
                <div>
                  <span className="inline-block px-4 py-2 text-[12px] font-semibold tracking-wide uppercase bg-[#1d1d1f] text-white rounded-full mb-8">
                    Step {activeStep + 1} of {data.steps.length}
                  </span>
                  <h3 className="text-[36px] sm:text-[48px] font-bold text-[#1d1d1f] leading-[1.1] tracking-[-0.02em] mb-6">
                    {data.steps[activeStep].title}
                  </h3>
                  <p className="text-[19px] text-[#86868b] leading-[1.5] tracking-[-0.01em]">
                    {data.steps[activeStep].description}
                  </p>
                </div>

                {/* Right: Details - no emojis */}
                {data.steps[activeStep].duration && (
                  <div className="grid gap-4">
                    {[
                      { label: "Duration", value: data.steps[activeStep].duration },
                      { label: "Focus", value: data.steps[activeStep].focus },
                      { label: "Output", value: data.steps[activeStep].output },
                    ]
                      .filter((item) => item.value)
                      .map((item, i) => (
                        <motion.div
                          key={item.label}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ ...appleSlow, delay: i * 0.1 }}
                          className="flex items-center justify-between p-5 bg-white rounded-2xl"
                        >
                          <span className="text-[14px] font-medium text-[#86868b] uppercase tracking-wide">
                            {item.label}
                          </span>
                          <span className="text-[17px] font-semibold text-[#1d1d1f]">
                            {item.value}
                          </span>
                        </motion.div>
                      ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          <div className="flex justify-center gap-4">
            <button
              onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
              disabled={activeStep === 0}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                activeStep === 0
                  ? "bg-[#f5f5f7] text-[#86868b] cursor-not-allowed"
                  : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed] cursor-pointer"
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => setActiveStep(Math.min(data.steps.length - 1, activeStep + 1))}
              disabled={activeStep === data.steps.length - 1}
              className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                activeStep === data.steps.length - 1
                  ? "bg-[#f5f5f7] text-[#86868b] cursor-not-allowed"
                  : "bg-[#f5f5f7] text-[#1d1d1f] hover:bg-[#e8e8ed] cursor-pointer"
              }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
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
      </div>
    </section>
  );
}
