"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ServicesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote } from "../shared";

interface ServicesProps {
  data: ServicesData;
}

export function Services({ data }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section ref={ref} className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-white text-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={data.status === "inferred" ? "Service packages based on your expertise - how would you name and structure these?" : ""}
            onLight
          />
        </div>

        <div className="flex flex-col md:flex-row justify-between items-baseline mb-10 sm:mb-16 md:mb-20 gap-4 sm:gap-6">
          <div>
            <span className="text-sm font-bold tracking-[0.2em] text-indigo-600 mb-3 sm:mb-4 block uppercase">{data.label}</span>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} className="text-2xl sm:text-4xl md:text-6xl font-serif mb-4 md:mb-0">
              {data.headline}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-neutral-500 max-w-xs text-sm sm:text-base md:text-right"
          >
            {data.tagline}
          </motion.p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {data.packages.map((pkg, i) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={`relative p-5 sm:p-6 md:p-8 lg:p-10 flex flex-col h-full cursor-default overflow-hidden group ${
                pkg.highlight ? "bg-neutral-900 text-white sm:col-span-2 lg:col-span-1" : "bg-neutral-100 text-black"
              }`}
              whileHover={{ y: -8, transition: { duration: 0.3, ease: "easeOut" } }}
            >
              {pkg.highlight && (
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-transparent via-indigo-500/10 to-transparent -translate-x-full"
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 3, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
                />
              )}
              <div className="mb-auto relative z-10">
                <motion.span
                  className={`inline-block px-2 sm:px-3 py-1 text-xs font-bold tracking-wider uppercase mb-4 sm:mb-6 ${
                    pkg.highlight ? "bg-indigo-500 text-white" : "bg-neutral-200 text-neutral-600"
                  }`}
                  whileHover={{ scale: 1.05 }}
                >
                  {pkg.timeline}
                </motion.span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-serif mb-3 sm:mb-4">{pkg.name}</h3>
                <p className={`mb-5 sm:mb-6 md:mb-8 leading-relaxed text-sm sm:text-base ${pkg.highlight ? "text-neutral-400" : "text-neutral-600"}`}>
                  {pkg.description}
                </p>
                <ul className="space-y-2 sm:space-y-3">
                  {pkg.deliverables.map((d, idx) => (
                    <motion.li
                      key={d}
                      className="flex items-start gap-2 sm:gap-3 text-xs sm:text-sm"
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: i * 0.1 + idx * 0.05 + 0.3 }}
                    >
                      <span className="opacity-50 group-hover:opacity-100 group-hover:text-indigo-500 transition-all">•</span>
                      {d}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <ContentNote status={data.status} title="Let's refine these together" onLight>
          These packages are structured based on your expertise arc. We can customize the names, timelines, deliverables, and which one to highlight as your primary offering. Pricing can be added when ready.
        </ContentNote>
      </div>
    </section>
  );
}

