"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";
import { parseHeroHeadline } from "@/lib/consultant-template/hero-headline";
import { usePreviewMode, ContentNote, MetaNote, AnimatedStat, SquigglyUnderline, Sparkle, friendlySpring } from "../shared";
import { getHeroNote } from "@/lib/consultant-template/preview-helpers";

interface HeroProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Hero({ consultant, hero, accentColor = "#A28F7A" }: HeroProps) {
  const { showNotes } = usePreviewMode();
  const secondaryColor = "#E9DCCB"; // Beige for highlights

  const visibleStats = hero.stats
    .filter(s => !s.label.toLowerCase().includes('recommendation'))
    .filter(s => showNotes || !s.isPlaceholder);

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { ...friendlySpring },
    },
  };

  return (
    <section className="relative min-h-screen bg-[#FDF8F3] overflow-hidden pt-24">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating sparkles */}
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="absolute top-32 right-[15%]"
        >
          <Sparkle color={secondaryColor} size={20} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="absolute top-48 left-[10%]"
        >
          <Sparkle color={accentColor} size={16} />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="absolute bottom-40 right-[20%]"
        >
          <Sparkle color={secondaryColor} size={14} />
        </motion.div>

        {/* Organic blob shape */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full"
          style={{ backgroundColor: accentColor }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-20">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Content (Title & Subtitle) */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="order-1"
          >
            {/* Role badge */}
            <motion.div variants={fadeUp} className="mb-6">
              <span
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
                style={{
                  backgroundColor: `${secondaryColor}30`,
                  color: "#3D3938",
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: accentColor }} />
                {consultant.role}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-stone-800 leading-[1.1] tracking-tight mb-6"
            >
              {(() => {
                const { segments, isLegacyFormat } = parseHeroHeadline(hero);
                if (isLegacyFormat) {
                  return (
                    <>
                      <span className="relative inline-block">
                        {hero.headlineHave}
                        <SquigglyUnderline color={accentColor} width={200} />
                      </span>
                      <br />
                      <span className="text-stone-400">{hero.headlineNeed}</span>
                    </>
                  );
                }
                return segments.map((segment, i) =>
                  segment.text === "\n" ? (
                    <br key={i} />
                  ) : segment.isAccent ? (
                    <span key={i} className="relative inline-block" style={{ color: accentColor }}>
                      {segment.text}
                      <SquigglyUnderline color={accentColor} width={segment.text.length * 12} />
                    </span>
                  ) : (
                    <span key={i}>{segment.text}</span>
                  )
                );
              })()}
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={fadeUp}
              className="text-lg sm:text-xl text-stone-600 leading-relaxed mb-8 lg:mb-8 max-w-lg"
            >
              {hero.subtext}
            </motion.p>

            {/* CTA Buttons - Desktop only (stays with content) */}
            <motion.div variants={fadeUp} className="hidden lg:flex flex-wrap items-center gap-4">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-white shadow-lg shadow-stone-300/30 transition-all"
                style={{ backgroundColor: accentColor }}
              >
                {hero.ctaText}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.a>
              <motion.a
                href="#services"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-stone-700 bg-white border-2 border-stone-200 hover:border-stone-300 transition-all"
              >
                Learn More
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right: Image - order-2 on mobile (after title/subtitle), stays in grid position on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative order-2"
          >
            {hero.headshot ? (
              <div className="relative">
                {/* Decorative background blob */}
                <div
                  className="absolute -inset-4 rounded-[60px] rotate-3 opacity-20"
                  style={{ backgroundColor: accentColor }}
                />
                <div
                  className="absolute -inset-4 rounded-[60px] -rotate-3 opacity-10"
                  style={{ backgroundColor: secondaryColor }}
                />
                {/* Image container with organic shape */}
                <div className="relative rounded-[48px] overflow-hidden shadow-2xl shadow-stone-300/30">
                  <img
                    src={hero.headshot}
                    alt={consultant.name}
                    className="w-full aspect-[4/5] object-cover"
                  />
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      background: `linear-gradient(135deg, ${accentColor} 0%, transparent 60%)`,
                    }}
                  />
                </div>
              </div>
            ) : (
              <motion.div
                className="aspect-square rounded-[48px] flex items-center justify-center shadow-2xl"
                style={{ backgroundColor: `${accentColor}15` }}
              >
                <div className="text-center">
                  <div
                    className="text-8xl font-bold mb-4"
                    style={{ color: accentColor }}
                  >
                    {consultant.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  {showNotes && (
                    <p className="text-amber-600 text-sm font-medium">Photo needed</p>
                  )}
                </div>
              </motion.div>
            )}
          </motion.div>

          {/* CTA Buttons - Mobile only (after image) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex lg:hidden flex-wrap items-center gap-4 order-3 w-full"
          >
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-white shadow-lg shadow-stone-300/30 transition-all"
              style={{ backgroundColor: accentColor }}
            >
              {hero.ctaText}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.a>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-base font-semibold text-stone-700 bg-white border-2 border-stone-200 hover:border-stone-300 transition-all"
            >
              Learn More
            </motion.a>
          </motion.div>
        </div>

        {/* Stats */}
        {visibleStats.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-16 lg:mt-24"
          >
            <div className="relative">
              {/* Background card with playful offset */}
              <div
                className="absolute inset-0 rounded-[32px] rotate-1 opacity-60"
                style={{ backgroundColor: secondaryColor }}
              />
              <div className="relative bg-white rounded-[32px] shadow-2xl shadow-stone-300/40 p-8 md:p-10 lg:p-12">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                  {visibleStats.map((stat, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      className={`relative ${i !== visibleStats.length - 1 ? "lg:border-r lg:border-stone-200" : ""}`}
                    >
                      <AnimatedStat
                        value={stat.value}
                        prefix={stat.prefix}
                        suffix={stat.suffix}
                        label={stat.label}
                        isPlaceholder={stat.isPlaceholder}
                        accentColor={accentColor}
                      />
                    </motion.div>
                  ))}
                </div>
                {(() => {
                  const note = getHeroNote(hero, !!hero.headshot);
                  return note.show ? (
                    <ContentNote status={hero.status} title={note.title}>
                      {note.message}
                    </ContentNote>
                  ) : null;
                })()}
                <MetaNote meta={hero._meta} status={hero.status} />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
