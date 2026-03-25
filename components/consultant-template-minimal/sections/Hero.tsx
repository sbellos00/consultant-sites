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

export function Hero({ consultant, hero, accentColor = "#292524" }: HeroProps) {
  const { showNotes } = usePreviewMode();
  const visibleStats = hero.stats.filter(s => !s.label.toLowerCase().includes('recommendation')).filter(s => showNotes || !s.isPlaceholder);

  return (
    <section className="min-h-screen flex flex-col justify-center px-6 pt-20 bg-amber-50/50">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div className="order-2 lg:order-1">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-sm font-medium tracking-widest uppercase mb-6"
              style={{ color: accentColor }}
            >
              {consultant.tagline}
            </motion.p>

            <motion.h1
              className="text-4xl sm:text-5xl lg:text-6xl font-medium text-stone-800 mb-6 tracking-tight leading-[1.1]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {parseHeroHeadline(hero).segments.map((segment, i) => 
                segment.text === "\n" ? (
                  <br key={i} />
                ) : segment.isAccent ? (
                  <span key={i} style={{ color: accentColor }}>{segment.text}</span>
                ) : (
                  <span key={i}>{segment.text}</span>
                )
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-stone-600 text-lg max-w-lg mb-8 leading-relaxed"
            >
              {hero.subtext}
            </motion.p>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white rounded-full transition-all duration-300 hover:opacity-90"
              style={{ backgroundColor: accentColor }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </motion.a>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="mt-16 pt-8 border-t border-amber-200/50"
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
                  />
                ))}
              </div>
              {(() => {
                const note = getHeroNote(hero, !!hero.headshot);
                return note.show && showNotes ? (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-4">
                    <ContentNote status={hero.status} title={note.title} inline>
                      {note.message}
                    </ContentNote>
                  </motion.div>
                ) : null;
              })()}
              <MetaNote meta={hero._meta} status={hero.status} />
            </motion.div>
          </div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none">
              {hero.headshot ? (
                <div
                  className="absolute inset-0 bg-cover bg-center rounded-2xl"
                  style={{ backgroundImage: `url('${hero.headshot}')` }}
                />
              ) : (
                <div className="absolute inset-0 bg-stone-500/10 rounded-2xl flex flex-col items-center justify-center">
                  <div 
                    className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-medium text-white mb-3"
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
          </motion.div>
        </div>
      </div>
    </section>
  );
}
