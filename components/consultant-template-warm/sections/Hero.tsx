"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";
import { parseHeroHeadline } from "@/lib/consultant-template/hero-headline";
import { getHeroNote } from "@/lib/consultant-template/preview-helpers";
import { AnimatedStat, ContentNote, MetaNote, arrowSlide, usePreviewMode } from "../shared";

interface HeroProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Hero({ consultant, hero, accentColor = "#c45d35" }: HeroProps) {
  const { showNotes } = usePreviewMode();
  
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-12 pt-20 sm:pt-24 bg-[#faf7f2] overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 rounded-full opacity-30"
          style={{ backgroundColor: accentColor, filter: "blur(120px)" }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.3, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-amber-100/50 blur-[100px]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(${accentColor} 1px, transparent 1px), linear-gradient(90deg, ${accentColor} 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      {/* Hero image - Desktop */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute right-0 top-1/2 -translate-y-1/2 w-[45%] h-[80%] hidden lg:block"
      >
        <div className="relative w-full h-full">
          <div 
            className="absolute inset-4 rounded-3xl overflow-hidden shadow-2xl"
            style={{ boxShadow: `0 25px 50px -12px ${accentColor}30` }}
          >
            {hero.headshot ? (
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${hero.headshot}')` }}
              />
            ) : (
              <div className="absolute inset-0 bg-stone-100 flex flex-col items-center justify-center">
                <div 
                  className="w-32 h-32 rounded-full flex items-center justify-center text-4xl font-serif text-white mb-4"
                  style={{ backgroundColor: accentColor }}
                >
                  {consultant.name.split(" ").map((n) => n[0]).join("")}
                </div>
                {showNotes && (
                  <p className="text-sm text-amber-600 font-medium">Photo needed</p>
                )}
              </div>
            )}
          </div>
          {/* Decorative frame */}
          <div 
            className="absolute inset-0 rounded-3xl border-2 translate-x-4 translate-y-4"
            style={{ borderColor: `${accentColor}30` }}
          />
        </div>
      </motion.div>

      {/* Mobile Hero */}
      <div className="lg:hidden relative -mx-4 sm:-mx-6 mb-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="relative w-full h-[45vh] min-h-[320px] max-h-[400px] overflow-hidden"
        >
          {hero.headshot ? (
            <>
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${hero.headshot}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#faf7f2] via-transparent to-[#faf7f2]/50" />
            </>
          ) : (
            <div className="absolute inset-0 bg-stone-100 flex flex-col items-center justify-center">
              <div 
                className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-serif text-white mb-3"
                style={{ backgroundColor: accentColor }}
              >
                {consultant.name.split(" ").map((n) => n[0]).join("")}
              </div>
              {showNotes && (
                <p className="text-sm text-amber-600 font-medium">Photo needed</p>
              )}
            </div>
          )}
        </motion.div>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-2xl pt-8 sm:pt-24 md:pt-32 lg:pt-0">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-base sm:text-lg mb-6"
          style={{ color: accentColor }}
        >
          {consultant.tagline}
        </motion.p>

        <motion.h1 
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.1] font-serif text-stone-800 mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {parseHeroHeadline(hero).segments.map((segment, i) => 
            segment.text === "\n" ? (
              <br key={i} />
            ) : segment.isAccent ? (
              <span key={i} className="italic" style={{ color: accentColor }}>{segment.text}</span>
            ) : (
              <span key={i}>{segment.text}</span>
            )
          )}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-stone-600 text-lg sm:text-xl max-w-xl mb-8 sm:mb-10 leading-relaxed"
        >
          {hero.subtext}
        </motion.p>

        <motion.a
          href="#contact"
          className="inline-flex items-center gap-3 px-8 py-4 text-base font-medium text-white rounded-full transition-all duration-300 hover:shadow-lg"
          style={{ backgroundColor: accentColor }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          whileHover="hover"
        >
          {hero.ctaText}
          <motion.svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            variants={arrowSlide}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </motion.svg>
        </motion.a>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="mt-12 sm:mt-16 pt-8 sm:pt-10 border-t border-stone-200"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-10">
            {hero.stats
              .filter(s => !s.label.toLowerCase().includes('recommendation'))
              .filter(s => showNotes || !s.isPlaceholder)
              .map((stat, i) => (
                <AnimatedStat
                  key={i}
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                  label={stat.label}
                  isPlaceholder={stat.isPlaceholder}
                />
              ))}
          </div>
          {(() => {
            const note = getHeroNote(hero, !!hero.headshot);
            return note.show ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="mt-4">
                <ContentNote status={hero.status} title={note.title} inline>
                  {note.message}
                </ContentNote>
              </motion.div>
            ) : null;
          })()}
          <MetaNote meta={hero._meta} status={hero.status} />
        </motion.div>
      </div>
    </section>
  );
}

