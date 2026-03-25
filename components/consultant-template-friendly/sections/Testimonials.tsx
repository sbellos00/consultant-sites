"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import type { TestimonialsData } from "@/lib/consultant-template/types";
import { SectionStatus, ContentNote, usePreviewMode, Sparkle } from "../shared";
import { getTestimonialsNote, getSectionStatusNote } from "@/lib/consultant-template/preview-helpers";

interface TestimonialsProps {
  data: TestimonialsData;
  accentColor?: string;
}

export function Testimonials({ data, accentColor = "#A28F7A" }: TestimonialsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const secondaryColor = "#E9DCCB";
  const { showNotes } = usePreviewMode();

  // Generate avatar colors based on index
  const avatarColors = [accentColor, secondaryColor, "#8B7355", "#6B8E6B"];

  // Show 3, 5, or 7+ testimonials - never 4 or 6
  // 1-3: show all, 4: show 3, 5: show 5, 6: show 5, 7+: show 7
  const getDisplayCount = (count: number) => {
    if (count <= 3) return count;
    if (count === 4) return 3;
    if (count === 5 || count === 6) return 5;
    return 7;
  };

  const displayCount = getDisplayCount(data.testimonials.length);
  const displayedTestimonials = data.testimonials.slice(0, displayCount);

  return (
    <section ref={ref} className="py-24 md:py-32 px-6 bg-[#FDF8F3] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-32 right-20 opacity-30">
        <Sparkle color={secondaryColor} size={20} />
      </div>
      <div className="absolute bottom-40 left-16 opacity-40">
        <Sparkle color={accentColor} size={16} />
      </div>
      <div
        className="absolute -top-48 -left-48 w-96 h-96 rounded-full opacity-10"
        style={{ backgroundColor: accentColor }}
      />
      <div
        className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full opacity-10"
        style={{ backgroundColor: secondaryColor }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="mb-4">
          <SectionStatus
            status={data.status}
            note={getSectionStatusNote(data.status, "Testimonials")}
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
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-stone-800 leading-tight">
            {data.headline}
          </h2>
        </motion.div>

        {/* Testimonials - Masonry-style layout */}
        <div className="grid md:grid-cols-2 gap-8">
          {displayedTestimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, rotate: -1 }}
              animate={isInView ? { opacity: 1, y: 0, rotate: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.12 }}
              className={`relative group ${i === 0 ? "md:col-span-2" : ""}`}
            >
              {/* Card */}
              <div className="relative">
                {/* Playful background offset */}
                <motion.div
                  className="absolute inset-0 rounded-[32px] transition-all duration-300 group-hover:rotate-1"
                  style={{
                    backgroundColor: i % 2 === 0 ? `${secondaryColor}40` : `${accentColor}15`,
                  }}
                />

                <div className="relative bg-white rounded-[32px] shadow-xl shadow-stone-200/40 p-8 md:p-10 transition-transform duration-300 group-hover:-translate-y-1">
                  {/* Featured testimonial layout */}
                  {i === 0 ? (
                    <div className="md:flex md:items-start md:gap-8">
                      {/* Large quote mark */}
                      <div className="shrink-0 mb-6 md:mb-0">
                        <div
                          className="w-20 h-20 rounded-3xl flex items-center justify-center"
                          style={{ backgroundColor: `${accentColor}10` }}
                        >
                          <svg
                            width="48"
                            height="48"
                            viewBox="0 0 24 24"
                            fill={accentColor}
                            className="opacity-60"
                          >
                            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                          </svg>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <blockquote className="text-xl md:text-2xl text-stone-700 leading-relaxed mb-8 font-medium">
                          "{t.quote}"
                        </blockquote>

                        <div className="flex items-center gap-4 pt-6 border-t border-stone-100">
                          {/* Avatar */}
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-xl font-bold shadow-lg"
                            style={{
                              backgroundColor: avatarColors[i % avatarColors.length],
                              boxShadow: `0 8px 24px ${avatarColors[i % avatarColors.length]}30`
                            }}
                          >
                            {t.author.charAt(0)}
                          </motion.div>
                          <div>
                            <div className="font-bold text-stone-800 text-lg">{t.author}</div>
                            <div className="text-stone-500">{t.role}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Regular testimonial card */
                    <>
                      {/* Quote mark */}
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                        style={{ backgroundColor: `${avatarColors[i % avatarColors.length]}15` }}
                      >
                        <svg
                          width="28"
                          height="28"
                          viewBox="0 0 24 24"
                          fill={avatarColors[i % avatarColors.length]}
                          className="opacity-60"
                        >
                          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                        </svg>
                      </div>

                      <blockquote className="text-lg text-stone-700 leading-relaxed mb-6">
                        "{t.quote}"
                      </blockquote>

                      <div className="flex items-center gap-4 pt-6 border-t border-stone-100">
                        {/* Avatar */}
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold shadow-md"
                          style={{
                            backgroundColor: avatarColors[i % avatarColors.length],
                            boxShadow: `0 6px 16px ${avatarColors[i % avatarColors.length]}25`
                          }}
                        >
                          {t.author.charAt(0)}
                        </motion.div>
                        <div>
                          <div className="font-bold text-stone-800">{t.author}</div>
                          <div className="text-sm text-stone-500">{t.role}</div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Placeholder cards */}
          {showNotes &&
            displayedTestimonials.length < 3 &&
            [1, 2].slice(0, 3 - displayedTestimonials.length).map((_, i) => (
              <motion.div
                key={`placeholder-${i}`}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + (displayedTestimonials.length + i) * 0.12 }}
                className="relative"
              >
                <div className="rounded-[32px] p-8 border-2 border-dashed border-sky-400/40 bg-sky-50/50 flex flex-col items-center justify-center text-center min-h-[280px]">
                  {/* Plus icon */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    className="w-16 h-16 rounded-2xl border-2 border-dashed border-sky-400/50 flex items-center justify-center mb-6"
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-sky-500/60">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </motion.div>
                  <p className="text-sky-600/80 font-semibold text-lg mb-2">Room for more voices</p>
                  <p className="text-stone-500 text-sm max-w-xs leading-relaxed">
                    A quote from a client or colleague would add powerful third-party validation here.
                  </p>
                </div>
              </motion.div>
            ))}
        </div>

        {(() => {
          const note = getTestimonialsNote(data);
          return note.show ? (
            <ContentNote status={data.status} title={note.title}>
              {note.message}
            </ContentNote>
          ) : null;
        })()}
      </div>
    </section>
  );
}
