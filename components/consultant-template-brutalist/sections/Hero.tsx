"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";
import { parseHeroHeadline } from "@/lib/consultant-template/hero-headline";
import { ContentNote, MetaNote, usePreviewMode, brutalSlow, SectionIndex } from "../shared";
import { getHeroNote } from "@/lib/consultant-template/preview-helpers";

interface HeroProps {
  consultant: ConsultantInfo;
  hero: HeroData;
}

export function Hero({ consultant, hero }: HeroProps) {
  const { showNotes } = usePreviewMode();

  // Filter out placeholders when notes are off, and always filter out "recommendations" stats
  const visibleStats = hero.stats
    .filter(s => !s.label.toLowerCase().includes('recommendation'))
    .filter(s => showNotes || !s.isPlaceholder);

  return (
    <section className="relative min-h-screen bg-white overflow-hidden pt-6 lg:pt-0">
      {/* Grid overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="h-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-6 lg:grid-cols-12">
          {Array(12).fill(0).map((_, i) => (
            <div key={i} className={`border-l border-black/5 ${i === 11 ? "border-r" : ""} ${i > 5 ? "hidden lg:block" : ""}`} />
          ))}
        </div>
      </div>

      <div className="relative max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="min-h-screen grid lg:grid-cols-12 gap-8 lg:gap-0 items-center">
          {/* Left: Content - takes 9 columns */}
          <div className="lg:col-span-9 pt-8 lg:pt-32 lg:pr-4">
            {/* Eyebrow with index */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...brutalSlow, delay: 0.2 }}
              className="flex items-center gap-4 mb-8"
            >
              <SectionIndex index="00" />
              <span className="text-[12px] font-mono uppercase tracking-[0.2em] text-black/60">
                {consultant.role}
              </span>
            </motion.div>

            {/* Main headline - Massive, editorial */}
            <div className="mb-10">
              {(() => {
                const { segments, isLegacyFormat } = parseHeroHeadline(hero);
                // Brutalist legacy: show keywords with "needs" connector
                if (isLegacyFormat) {
                  return (
                    <>
                      <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...brutalSlow, delay: 0.3 }}
                        className="text-[clamp(48px,10vw,120px)] font-bold leading-[1] tracking-[-0.06em] text-black mb-2"
                      >
                        {hero.headlineHave}
                      </motion.h1>
                      <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ ...brutalSlow, delay: 0.4 }}
                        className="flex items-baseline gap-4"
                      >
                        <span className="text-[clamp(20px,3vw,40px)] font-bold text-black/30 tracking-tight">
                          needs
                        </span>
                        <span className="text-[clamp(48px,10vw,120px)] font-bold leading-[1] tracking-[-0.06em] text-black italic">
                          {hero.headlineNeed}
                        </span>
                      </motion.div>
                    </>
                  );
                }
                // Custom headline: render each segment
                return (
                  <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ ...brutalSlow, delay: 0.3 }}
                    className="text-[clamp(44px,9vw,108px)] font-bold leading-[1] tracking-[-0.06em] text-black"
                  >
                    {segments.map((segment, i) =>
                      segment.text === "\n" ? (
                        <br key={i} />
                      ) : segment.isAccent ? (
                        <em key={i} className="italic">{segment.text}</em>
                      ) : (
                        <span key={i}>{segment.text}</span>
                      )
                    )}
                  </motion.h1>
                );
              })()}
            </div>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...brutalSlow, delay: 0.5 }}
              className="text-[18px] sm:text-[21px] text-black/60 leading-[1.6] max-w-[520px] mb-12 font-light"
            >
              {hero.subtext}
            </motion.p>

            {/* CTA - Stark brutalist buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...brutalSlow, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-8 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-white bg-black hover:bg-black/80 transition-colors"
              >
                {hero.ctaText}
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-8 py-4 text-[13px] font-bold uppercase tracking-[0.15em] text-black border-2 border-black hover:bg-black hover:text-white transition-all"
              >
                Explore
              </a>
            </motion.div>
          </div>

          {/* Right: Image - takes 3 columns */}
          <div className="lg:col-span-3 lg:col-start-10 relative lg:pt-24">
            {hero.headshot ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ ...brutalSlow, delay: 0.4 }}
                className="relative max-w-[360px] ml-auto"
              >
                {/* Image container with brutalist frame */}
                <div className="relative aspect-[4/5] bg-black/5 overflow-hidden">
                  <img
                    src={hero.headshot}
                    alt={consultant.name}
                    className="w-full h-full object-cover"
                  />
                  {/* Corner accents */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-l-4 border-t-4 border-black" />
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-r-4 border-b-4 border-black" />
                </div>
                
                {/* Caption - hidden on mobile to avoid stats overlap */}
                <div className="absolute -bottom-12 left-0 right-0 hidden lg:flex justify-between items-end font-mono text-[11px] tracking-wider text-black/40">
                  <span>[PORTRAIT—2024]</span>
                  <span>{consultant.location}</span>
                </div>
              </motion.div>
            ) : (
              <div className="aspect-[4/5] max-w-[360px] ml-auto bg-black/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 border-4 border-black flex items-center justify-center">
                    <span className="text-[36px] font-black uppercase text-black">
                      {consultant.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  {showNotes && (
                    <p className="font-mono text-[10px] uppercase tracking-wider text-amber-600">
                      Photo placeholder
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats bar - Bottom edge */}
      {visibleStats.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...brutalSlow, delay: 0.8 }}
          className="border-t-2 border-black bg-white"
        >
          <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x-2 divide-black">
              {visibleStats.map((stat, i) => (
                <div key={i} className="py-10 px-6 first:pl-0 last:pr-0">
                  {stat.isPlaceholder ? (
                    <>
                      <div className="text-[48px] font-bold text-black/20 leading-none tracking-tight">
                        --
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-amber-600 mt-2">
                        {stat.label}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-[48px] sm:text-[56px] font-bold text-black leading-none tracking-tight">
                        {stat.prefix}{stat.value}{stat.suffix}
                      </div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-black/50 mt-2">
                        {stat.label}
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
            {(() => {
              const note = getHeroNote(hero, !!hero.headshot);
              return showNotes && note.show ? (
                <ContentNote status={hero.status} title={note.title}>
                  {note.message}
                </ContentNote>
              ) : null;
            })()}
            <MetaNote meta={hero._meta} status={hero.status} dark />
          </div>
        </motion.div>
      )}
    </section>
  );
}

