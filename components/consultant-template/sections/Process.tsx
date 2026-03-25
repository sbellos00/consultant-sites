"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import type { ProcessData } from "@/lib/consultant-template/types";
import { SectionStatus } from "../shared";

interface ProcessProps {
  data: ProcessData;
}

export function Process({ data }: ProcessProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const [activeStep, setActiveStep] = useState(0);

  const nextStep = () => setActiveStep((prev) => Math.min(prev + 1, data.steps.length - 1));
  const prevStep = () => setActiveStep((prev) => Math.max(prev - 1, 0));

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={data.status === "inferred" ? "Process flow based on your approach - does this match your typical workflow?" : ""}
          />
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="mb-12 sm:mb-16 md:mb-24 flex flex-col md:flex-row md:items-end gap-4 sm:gap-6">
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-3 sm:mb-4 block uppercase">{data.label}</span>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-serif text-white">{data.headline}</h2>
          </div>
          <div className="h-px bg-neutral-800 w-24 mb-4 hidden md:block" />
        </motion.div>

        {/* MOBILE: Step Carousel */}
        <div className="lg:hidden">
          <div className="flex items-center justify-center gap-2 mb-8">
            {data.steps.map((_, i) => (
              <button key={i} onClick={() => setActiveStep(i)} className="relative group cursor-pointer">
                <div
                  className={`w-10 h-1 rounded-full transition-all duration-300 ${
                    i === activeStep ? "bg-indigo-500" : i < activeStep ? "bg-indigo-500/40" : "bg-neutral-700"
                  }`}
                />
                {i === activeStep && (
                  <motion.div layoutId="stepIndicator" className="absolute inset-0 rounded-full bg-indigo-500" transition={{ type: "spring", stiffness: 400, damping: 30 }} />
                )}
              </button>
            ))}
          </div>

          <div className="relative min-h-[280px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="text-center px-4"
              >
                <div className="relative inline-flex items-center justify-center mb-6">
                  <div className="absolute inset-0 w-20 h-20 rounded-full border border-indigo-500/20 -m-2" />
                  <div className="w-16 h-16 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
                    <span className="text-3xl font-serif text-indigo-400">{data.steps[activeStep].num}</span>
                  </div>
                </div>
                <h3 className="text-2xl font-serif text-white mb-4">{data.steps[activeStep].title}</h3>
                <p className="text-neutral-400 leading-relaxed max-w-sm mx-auto">{data.steps[activeStep].description}</p>
                <div className="mt-8 text-xs text-neutral-600 tracking-widest">
                  {activeStep + 1} / {data.steps.length}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevStep}
              disabled={activeStep === 0}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                activeStep === 0 ? "border-neutral-800 text-neutral-700 cursor-not-allowed" : "border-neutral-600 text-neutral-400 hover:border-indigo-500 hover:text-indigo-400 cursor-pointer"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={nextStep}
              disabled={activeStep === data.steps.length - 1}
              className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all ${
                activeStep === data.steps.length - 1 ? "border-neutral-800 text-neutral-700 cursor-not-allowed" : "border-neutral-600 text-neutral-400 hover:border-indigo-500 hover:text-indigo-400 cursor-pointer"
              }`}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* DESKTOP: Split Layout with Side Navigation */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-16 xl:gap-24">
          <div className="lg:col-span-4 relative min-h-[420px]">
            <div className="absolute left-[19px] top-5 bottom-5 w-px bg-neutral-800" />
            <motion.div
              className="absolute left-[19px] top-5 w-px bg-gradient-to-b from-indigo-500 to-indigo-500/20"
              initial={{ height: 0 }}
              animate={{ height: `${((activeStep + 1) / data.steps.length) * 100}%` }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />

            <div className="space-y-0 h-full flex flex-col justify-between">
              {data.steps.map((step, i) => (
                <motion.button
                  key={step.num}
                  onClick={() => setActiveStep(i)}
                  className={`w-full text-left pl-16 pr-6 py-5 relative group transition-all duration-300 cursor-pointer ${
                    i === activeStep ? "bg-white/[0.03]" : "hover:bg-white/[0.02]"
                  }`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1 }}
                >
                  <div
                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 z-10 ${
                      i === activeStep
                        ? "bg-indigo-500 text-black scale-110"
                        : i < activeStep
                        ? "bg-[#0a0a0a] text-indigo-400 border-2 border-indigo-500"
                        : "bg-[#0a0a0a] text-neutral-500 border border-neutral-700 group-hover:border-neutral-600"
                    }`}
                  >
                    {step.num}
                  </div>
                  {i === activeStep && (
                    <motion.div
                      layoutId="activeStepBar"
                      className="absolute right-0 top-2 bottom-2 w-[2px] bg-indigo-500"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <div className={`text-xl font-serif transition-colors ${i === activeStep ? "text-white" : "text-neutral-400 group-hover:text-neutral-300"}`}>
                    {step.title}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8 relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="h-full"
              >
                <div className="absolute -top-8 -right-4 text-[20rem] font-serif text-white/[0.02] leading-none pointer-events-none select-none">
                  {data.steps[activeStep].num}
                </div>
                <div className="relative z-10 pt-4">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="text-indigo-400 text-sm font-bold tracking-[0.25em] uppercase">
                      Phase {activeStep + 1} of {data.steps.length}
                    </span>
                    <div className="h-px flex-1 bg-gradient-to-r from-indigo-500/50 to-transparent" />
                  </div>
                  <h3 className="text-5xl xl:text-6xl font-serif text-white mb-8 leading-tight">{data.steps[activeStep].title}</h3>
                  <p className="text-xl text-neutral-400 leading-relaxed mb-12 max-w-2xl">{data.steps[activeStep].description}</p>

                  {data.steps[activeStep].duration && (
                    <div className="grid grid-cols-3 gap-6">
                      {[
                        { label: "Duration", value: data.steps[activeStep].duration },
                        { label: "Focus", value: data.steps[activeStep].focus },
                        { label: "Output", value: data.steps[activeStep].output },
                      ]
                        .filter((item) => item.value)
                        .map((item, idx) => (
                          <motion.div
                            key={item.label}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + idx * 0.1 }}
                            className="border-t border-white/10 pt-4"
                          >
                            <div className="text-sm text-neutral-400 uppercase tracking-widest mb-2">{item.label}</div>
                            <div className="text-white font-medium">{item.value}</div>
                          </motion.div>
                        ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}

