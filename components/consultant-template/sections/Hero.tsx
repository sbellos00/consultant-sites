"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";
import { parseHeroHeadline } from "@/lib/consultant-template/hero-headline";
import { AnimatedStat, ContentNote, arrowSlide, usePreviewMode } from "../shared";

interface HeroProps {
  consultant: ConsultantInfo;
  hero: HeroData;
}

export function Hero({ consultant, hero }: HeroProps) {
  const { showNotes } = usePreviewMode();
  
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 md:px-12 bg-[#0a0a0a] overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-linear-to-br from-neutral-900 via-[#0a0a0a] to-black opacity-80" />
        <motion.div
          className="absolute top-0 right-0 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] bg-indigo-900/8 rounded-full blur-[80px] sm:blur-[100px] md:blur-[120px] -translate-y-1/2 translate-x-1/2 mix-blend-screen"
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 left-0 w-[300px] sm:w-[400px] md:w-[600px] h-[300px] sm:h-[400px] md:h-[600px] bg-teal-900/5 rounded-full blur-[60px] sm:blur-[80px] md:blur-[100px] translate-y-1/2 -translate-x-1/2 mix-blend-screen"
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.6, 0.5] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      {/* Desktop Hero Image */}
      {hero.headshot ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute right-0 top-0 bottom-0 w-2/3 md:w-1/2 lg:w-2/5 pointer-events-none hidden sm:block"
          style={{
            maskImage: "linear-gradient(to left, transparent 0%, black 15%, black 60%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to left, transparent 0%, black 15%, black 60%, transparent 100%)",
          }}
        >
          <div
            className="absolute inset-0 bg-cover bg-no-repeat opacity-25 md:opacity-40"
            style={{
              backgroundImage: `url('${hero.headshot}')`,
              backgroundPosition: "center 20%",
              maskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
              WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 15%, black 85%, transparent 100%)",
            }}
          />
          <div className="absolute inset-0 bg-indigo-900/10 mix-blend-overlay" />
        </motion.div>
      ) : showNotes && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
          className="absolute right-12 top-1/2 -translate-y-1/2 hidden sm:flex flex-col items-center justify-center"
        >
          <div className="w-32 h-32 rounded-full bg-indigo-900/30 border-2 border-indigo-500/30 flex items-center justify-center text-3xl font-serif text-indigo-400/60 mb-3">
            {consultant.name.split(" ").map((n) => n[0]).join("")}
          </div>
          <p className="text-sm text-amber-400 font-medium">Photo needed</p>
        </motion.div>
      )}

      {/* Mobile Hero */}
      {hero.headshot ? (
        <div className="sm:hidden relative -mx-4 sm:-mx-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="relative w-screen h-[50vh] min-h-[360px] max-h-[450px] overflow-hidden"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${hero.headshot}')`,
                backgroundPosition: "center 15%",
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-[#0a0a0a]/70" />
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute bottom-0 left-0 right-0 px-5 pb-5"
            >
              <div className="flex justify-between items-baseline w-full">
                <span className="text-white/80 font-serif text-base">{consultant.name}</span>
                <span className="text-white/80 font-serif text-base">{consultant.role}</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      ) : showNotes && (
        <div className="sm:hidden relative -mx-4 mb-8">
          <div className="w-full py-12 flex flex-col items-center justify-center bg-neutral-900/50">
            <div className="w-24 h-24 rounded-full bg-indigo-900/30 border-2 border-indigo-500/30 flex items-center justify-center text-2xl font-serif text-indigo-400/60 mb-3">
              {consultant.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <p className="text-sm text-amber-400 font-medium">Photo needed</p>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl pt-8 sm:pt-32 md:pt-40 mx-auto sm:mr-auto sm:ml-0 md:ml-12 w-full">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="hidden sm:block text-indigo-400/80 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 md:mb-8 font-medium tracking-wide"
          >
            {consultant.tagline}
          </motion.p>

          <h1 className="text-[10vw] sm:text-[9vw] md:text-[6.5vw] lg:text-[6vw] leading-[0.95] sm:leading-[0.9] font-serif text-white mb-6 sm:mb-8 md:mb-12 tracking-tight">
            {parseHeroHeadline(hero).segments.map((segment, i) => 
              segment.text === "\n" ? (
                <br key={i} />
              ) : segment.isAccent ? (
                <motion.span
                  key={i}
                  className="italic font-light bg-gradient-to-r from-indigo-400 via-indigo-500 to-indigo-600 bg-clip-text text-transparent"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  {segment.text}
                </motion.span>
              ) : (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  {segment.text}
                </motion.span>
              )
            )}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="text-neutral-400 text-base sm:text-lg md:text-xl max-w-xl mb-6 sm:mb-8 md:mb-10 leading-relaxed"
          >
            {hero.subtext}
          </motion.p>

          <motion.a
            href="#contact"
            className="inline-flex items-center gap-2 sm:gap-3 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base font-serif text-white bg-indigo-600/20 hover:bg-indigo-600/30 backdrop-blur-sm border border-indigo-500/30 hover:border-indigo-500/50 rounded-full transition-colors duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1, ease: [0.22, 1, 0.36, 1] }}
            whileHover="hover"
          >
            {hero.ctaText}
            <motion.svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              variants={arrowSlide}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </motion.svg>
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 sm:mt-12 md:mt-16"
        >
          <div className="border-t border-white/10 pt-8 sm:pt-10 md:pt-12 max-w-2xl">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-10">
              {hero.stats.map((stat, i) => (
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
            {hero.stats.some((s) => s.isPlaceholder) && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="mt-4">
                <ContentNote status="placeholder" title="Stats Pending" inline>
                  We'd love to add metrics here. What numbers would you like to highlight?
                </ContentNote>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

