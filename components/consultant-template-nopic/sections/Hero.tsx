"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";
import { parseHeroHeadline } from "@/lib/consultant-template/hero-headline";
import { getHeroNote } from "@/lib/consultant-template/preview-helpers";
import { AnimatedStat, ContentNote, MetaNote, usePreviewMode } from "../shared";

interface HeroProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Hero({ consultant, hero, accentColor = "#1a1a1a" }: HeroProps) {
  const { showNotes } = usePreviewMode();
  const visibleStats = hero.stats
    .filter(s => !s.label.toLowerCase().includes("recommendation"))
    .filter(s => showNotes || !s.isPlaceholder);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 bg-neutral-950 text-white">
      <div className="max-w-4xl mx-auto w-full text-center pt-24 pb-16">
        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-sm font-medium tracking-widest uppercase text-neutral-400 mb-8"
        >
          {consultant.tagline}
        </motion.p>

        {/* Headline — large, bold, centered */}
        <motion.h1
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          {parseHeroHeadline(hero).segments.map((segment, i) =>
            segment.text === "\n" ? (
              <br key={i} />
            ) : segment.isAccent ? (
              <span key={i} className="italic text-neutral-400">{segment.text}</span>
            ) : (
              <span key={i}>{segment.text}</span>
            )
          )}
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-neutral-400 text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          {hero.subtext}
        </motion.p>

        {/* CTA */}
        <motion.a
          href="#contact"
          className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-semibold bg-white text-neutral-900 rounded-full transition-all hover:bg-neutral-200"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {hero.ctaText}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </motion.a>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-20 pt-10 border-t border-neutral-800"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {visibleStats.map((stat, i) => (
              <AnimatedStat
                key={i}
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                label={stat.label}
                isPlaceholder={stat.isPlaceholder}
                dark
              />
            ))}
          </div>
          {(() => {
            const note = getHeroNote(hero, false);
            return note.show && showNotes ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-4">
                <ContentNote status={hero.status} title={note.title} inline onDark>
                  {note.message}
                </ContentNote>
              </motion.div>
            ) : null;
          })()}
          <MetaNote meta={hero._meta} status={hero.status} onDark />
        </motion.div>
      </div>
    </section>
  );
}
