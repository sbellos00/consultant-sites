"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { PainPointsData } from "@/lib/consultant-template/types";
import { SectionStatus, fadeUp, stagger, getIconByKeyword } from "../shared";

interface ProblemProps {
  data: PainPointsData;
}

export function Problem({ data }: ProblemProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={data.status === "inferred" ? "Inferred from LinkedIn - does this resonate with your clients' challenges?" : ""}
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="lg:col-span-4">
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-400 mb-4 sm:mb-6 block uppercase">{data.label}</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-white mb-4 sm:mb-6">{data.headline}</h2>
            <p className="text-neutral-400 text-base sm:text-lg leading-relaxed">{data.description}</p>
          </motion.div>

          <motion.div initial="hidden" animate={isInView ? "visible" : "hidden"} variants={stagger} className="lg:col-span-8">
            {/* Mobile: Clean list-style layout */}
            <div className="sm:hidden space-y-0 divide-y divide-white/10">
              {data.painPoints.map((pain) => (
                <motion.div key={pain.label} variants={fadeUp} className="py-5 group">
                  <div className="flex items-start gap-4">
                    <div className="text-indigo-500/70 mt-0.5 shrink-0">{getIconByKeyword(pain.iconKeyword)}</div>
                    <div>
                      <h3 className="text-base text-white font-medium mb-2">{pain.label}</h3>
                      <p className="text-neutral-500 leading-relaxed text-sm">{pain.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
              {data.quote && (
                <motion.div variants={fadeUp} className="py-6">
                  <div className="pl-4 border-l-2 border-indigo-500/40">
                    <p className="text-base text-white/80 font-serif italic">"{data.quote}"</p>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Desktop: Card grid layout */}
            <div className="hidden sm:grid sm:grid-cols-2 gap-6 md:gap-8">
              {data.painPoints.map((pain) => (
                <motion.div
                  key={pain.label}
                  variants={fadeUp}
                  className="bg-white/5 p-6 md:p-8 border border-white/5 transition-all duration-300 hover:border-indigo-500/30 hover:bg-white/[0.07] group cursor-default"
                  whileHover={{ y: -4, transition: { duration: 0.2 } }}
                >
                  <div className="text-white mb-6 opacity-60 group-hover:opacity-100 transition-opacity">
                    {getIconByKeyword(pain.iconKeyword)}
                  </div>
                  <h3 className="text-xl text-white font-serif italic mb-4 group-hover:text-indigo-400/90 transition-colors">
                    {pain.label}
                  </h3>
                  <p className="text-neutral-400 leading-relaxed text-base md:text-lg">{pain.text}</p>
                </motion.div>
              ))}
              {data.quote && (
                <motion.div
                  variants={fadeUp}
                  className="bg-linear-to-br from-indigo-900/20 to-neutral-900 p-6 md:p-8 border border-indigo-500/20 flex flex-col justify-center relative overflow-hidden col-span-2 md:col-span-1"
                  whileHover={{ scale: 1.02, transition: { duration: 0.3 } }}
                >
                  <motion.div
                    className="absolute inset-0 bg-indigo-500/5"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "0%" }}
                    transition={{ duration: 0.4 }}
                  />
                  <p className="text-xl text-white font-serif italic relative z-10">"{data.quote}"</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

