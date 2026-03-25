"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { ServicesData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, MetaNote, FriendlyCard, Sparkle, fadeUp, stagger } from "../shared";
import { getServicesNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface ServicesProps {
  data: ServicesData;
  accentColor?: string;
}

export function Services({ data, accentColor = "#A28F7A" }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const secondaryColor = "#E9DCCB";

  return (
    <section id="services" ref={ref} className="py-24 md:py-32 px-6 bg-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-32 left-10 opacity-30">
        <Sparkle color={accentColor} size={16} />
      </div>
      <div className="absolute bottom-24 right-16 opacity-40">
        <Sparkle color={secondaryColor} size={20} />
      </div>

      <div className="max-w-6xl mx-auto">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Services")}
          />
        </div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center max-w-3xl mx-auto mb-16"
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
          <p className="text-lg text-stone-600 leading-relaxed">
            {data.tagline}
          </p>
        </motion.div>

        {/* Service Packages */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={stagger}
          className="grid md:grid-cols-3 gap-8"
        >
          {data.packages.map((pkg, i) => (
            <motion.div key={pkg.name} variants={fadeUp}>
              <div
                className={`rounded-3xl p-8 h-full flex flex-col relative overflow-hidden ${
                  pkg.highlight
                    ? "text-white shadow-xl"
                    : "bg-white border-2 border-stone-100 shadow-lg shadow-stone-200/30"
                }`}
                style={pkg.highlight ? { backgroundColor: accentColor } : {}}
              >
                {/* Highlight badge */}
                {pkg.highlight && (
                  <div
                    className="absolute top-0 right-0 px-4 py-1.5 rounded-bl-2xl text-sm font-semibold"
                    style={{ backgroundColor: secondaryColor, color: "#3D3938" }}
                  >
                    Popular
                  </div>
                )}

                {/* Timeline */}
                <span
                  className={`inline-block self-start px-3 py-1 rounded-full text-xs font-semibold mb-6 ${
                    pkg.highlight
                      ? "bg-white/20 text-white"
                      : "text-stone-600"
                  }`}
                  style={!pkg.highlight ? { backgroundColor: `${secondaryColor}30` } : {}}
                >
                  {pkg.timeline}
                </span>

                {/* Package name */}
                <h3 className={`text-2xl font-bold mb-3 ${pkg.highlight ? "text-white" : "text-stone-800"}`}>
                  {pkg.name}
                </h3>

                {/* Description */}
                <p className={`mb-8 leading-relaxed ${pkg.highlight ? "text-white/80" : "text-stone-600"}`}>
                  {pkg.description}
                </p>

                {/* Deliverables */}
                <ul className="space-y-3 mt-auto">
                  {pkg.deliverables.map((d, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          pkg.highlight ? "bg-white/20" : ""
                        }`}
                        style={!pkg.highlight ? { backgroundColor: `${accentColor}15` } : {}}
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke={pkg.highlight ? "white" : accentColor}
                          strokeWidth="3"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                      </div>
                      <span className={pkg.highlight ? "text-white/90" : "text-stone-700"}>{d}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.a
                  href="#contact"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`mt-8 py-3 rounded-full text-center font-semibold transition-all ${
                    pkg.highlight
                      ? "bg-white text-stone-800 hover:bg-stone-100"
                      : "text-white hover:opacity-90"
                  }`}
                  style={!pkg.highlight ? { backgroundColor: accentColor } : {}}
                >
                  Get Started
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {(() => {
          const note = getServicesNote(data);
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
