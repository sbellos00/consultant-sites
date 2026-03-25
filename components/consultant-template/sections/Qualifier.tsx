"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { QualifiersData } from "@/lib/consultant-template/types";
import { SectionStatus } from "../shared";

interface QualifierProps {
  data: QualifiersData;
}

export function Qualifier({ data }: QualifierProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={data.status === "inferred" ? "Based on your specializations - any adjustments to ideal client profile?" : ""}
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Header */}
          <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} className="lg:pr-8">
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-4 block uppercase">{data.label}</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white mb-6">{data.headline}</h2>
            <p className="text-neutral-500 text-base lg:text-lg leading-relaxed">{data.description}</p>
          </motion.div>

          {/* Right: Checklist */}
          <div className="space-y-0">
            {data.items.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.1 + 0.2 }}
                className="group"
              >
                <div className={`flex items-start gap-4 py-5 ${i !== data.items.length - 1 ? "border-b border-white/5" : ""}`}>
                  {/* Checkbox */}
                  <div className="shrink-0 mt-0.5">
                    <motion.div
                      className="w-6 h-6 rounded border-2 border-indigo-500/40 flex items-center justify-center bg-indigo-500/5 group-hover:border-indigo-500 group-hover:bg-indigo-500/10 transition-all"
                      whileHover={{ scale: 1.1 }}
                    >
                      <motion.svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="text-indigo-500"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                        transition={{ delay: i * 0.1 + 0.4, duration: 0.3 }}
                      >
                        <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
                      </motion.svg>
                    </motion.div>
                  </div>

                  {/* Text */}
                  <p className="text-neutral-300 text-base lg:text-lg leading-relaxed group-hover:text-white transition-colors">{item}</p>
                </div>
              </motion.div>
            ))}

            {/* CTA hint */}
            <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }} className="pt-6 mt-2">
              <p className="text-sm text-neutral-600 italic">
                Sound like you?{" "}
                <a href="#contact" className="text-indigo-500/80 hover:text-indigo-400 transition-colors">
                  Let's talk →
                </a>
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

