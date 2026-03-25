"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";
import { parseHeroHeadline } from "@/lib/consultant-template/hero-headline";
import { usePreviewMode, ContentNote, MetaNote, playfulSpring } from "../shared";
import { getHeroNote } from "@/lib/consultant-template/preview-helpers";

interface HeroProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Hero({ consultant, hero, accentColor = "#FF5722" }: HeroProps) {
  const { showNotes } = usePreviewMode();

  // Filter out placeholders when notes are off, always filter recommendations
  const visibleStats = hero.stats
    .filter(s => !s.label.toLowerCase().includes('recommendation'))
    .filter(s => showNotes || !s.isPlaceholder);

  // Bouncy animation for elements
  const bounceIn = {
    hidden: { opacity: 0, y: 60, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { ...playfulSpring, stiffness: 150, damping: 12 },
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  return (
    <section className="relative min-h-screen bg-zinc-950 overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-20"
          style={{ backgroundColor: accentColor }}
        />
        <motion.div
          initial={{ scale: 0, rotate: 20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
          className="absolute top-1/2 -left-48 w-80 h-80 rounded-full opacity-10"
          style={{ backgroundColor: accentColor }}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 min-h-screen grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-8 lg:gap-0">
        {/* Left: Text content */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-center px-6 sm:px-12 lg:px-16 xl:px-24 py-20 lg:py-32 order-2 lg:order-1"
        >
          {/* Role badge */}
          <motion.div variants={bounceIn} className="mb-6">
            <span
              className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase"
              style={{ backgroundColor: `${accentColor}20`, color: accentColor }}
            >
              {consultant.role}
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={bounceIn}
            className="hero-headline text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal text-white leading-[1.05] tracking-tight mb-8"
          >
            {(() => {
              const { segments, isLegacyFormat } = parseHeroHeadline(hero);
              if (isLegacyFormat) {
                return (
                  <>
                    <span className="text-white">You have the </span>
                    <span style={{ color: accentColor }}>{hero.headlineHave}</span>
                    <br />
                    <span className="text-zinc-500">You need the {hero.headlineNeed}</span>
                  </>
                );
              }
              return segments.map((segment, i) =>
                segment.text === "\n" ? (
                  <br key={i} />
                ) : segment.isAccent ? (
                  <span key={i} style={{ color: accentColor }}>
                    {segment.text}
                  </span>
                ) : (
                  <span key={i}>{segment.text}</span>
                )
              );
            })()}
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={bounceIn}
            className="text-lg sm:text-xl text-zinc-400 leading-relaxed mb-10 max-w-lg"
          >
            {hero.subtext}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={bounceIn} className="flex flex-wrap items-center gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-white rounded-full transition-all"
              style={{ backgroundColor: accentColor }}
            >
              {hero.ctaText}
              <svg
                className="ml-2 w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-6 py-2.5 text-sm font-semibold text-zinc-400 hover:text-white transition-colors"
            >
              See my work
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right: Image with clip-path animation */}
        <div className="relative order-1 lg:order-2 flex items-center justify-center lg:justify-end min-h-[400px] lg:min-h-0">
          {hero.headshot ? (
            <motion.div
              initial={{ clipPath: "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)" }}
              animate={{ clipPath: "polygon(20% 0, 100% 0, 100% 100%, 0% 100%)" }}
              transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              className="relative w-full h-full lg:h-screen"
            >
              {/* Accent color overlay */}
              <div
                className="absolute inset-0 mix-blend-multiply opacity-20 z-10"
                style={{ backgroundColor: accentColor }}
              />
              <img
                src={hero.headshot}
                alt={consultant.name}
                className="w-full h-full object-cover"
              />
              {/* Gradient overlay for text readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/50 to-transparent lg:hidden" />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...playfulSpring, delay: 0.3 }}
              className="w-64 h-64 rounded-full flex items-center justify-center"
              style={{ backgroundColor: `${accentColor}20`, border: `4px solid ${accentColor}` }}
            >
              <span className="text-6xl font-black" style={{ color: accentColor }}>
                {consultant.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Stats bar */}
      {visibleStats.length > 0 && (
        <div className="relative z-10 border-t border-zinc-800">
          <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-12 lg:py-16">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10%" }}
              variants={staggerContainer}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12"
            >
              {visibleStats.map((stat, i) => (
                <motion.div key={i} variants={bounceIn} className="text-center lg:text-left">
                  {stat.isPlaceholder ? (
                    <>
                      <div className="text-4xl lg:text-5xl font-black text-zinc-700">--</div>
                      <div className="text-sm font-medium text-amber-500 mt-2">{stat.label}</div>
                    </>
                  ) : (
                    <>
                      <div
                        className="text-4xl lg:text-5xl font-black"
                        style={{ color: accentColor }}
                      >
                        {stat.prefix}
                        {stat.value}
                        {stat.suffix}
                      </div>
                      <div className="text-sm font-medium text-zinc-500 mt-2 uppercase tracking-wide">
                        {stat.label}
                      </div>
                    </>
                  )}
                </motion.div>
              ))}
            </motion.div>
            {(() => {
              const note = getHeroNote(hero, !!hero.headshot);
              return note.show ? (
                <ContentNote status={hero.status} title={note.title} onDark>
                  {note.message}
                </ContentNote>
              ) : null;
            })()}
            <MetaNote meta={hero._meta} status={hero.status} onDark />
          </div>
        </div>
      )}
    </section>
  );
}
