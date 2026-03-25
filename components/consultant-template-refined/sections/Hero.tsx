"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";
import { parseHeroHeadline } from "@/lib/consultant-template/hero-headline";
import { AnimatedStat, ContentNote, MetaNote, arrowSlide, usePreviewMode } from "../shared";
import { getHeroNote } from "@/lib/consultant-template/preview-helpers";

interface HeroProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Hero({ consultant, hero, accentColor = "#2E5C55" }: HeroProps) {
  const { showNotes } = usePreviewMode();

  const renderHeadline = () => {
    const { segments, isLegacyFormat } = parseHeroHeadline(hero);
    if (isLegacyFormat) {
      return (
        <>
          You have the <span className="italic font-normal">{hero.headlineHave}</span>.
          <br />
          <span className="text-neutral-400">You need the {hero.headlineNeed}.</span>
        </>
      );
    }
    return segments.map((segment, i) =>
      segment.text === "\n" ? (
        <br key={i} />
      ) : segment.isAccent ? (
        <span key={i} className="italic font-normal">{segment.text}</span>
      ) : (
        <span key={i}>{segment.text}</span>
      )
    );
  };

  const ImageBlock = ({ className = "" }: { className?: string }) => (
    <div className={`relative overflow-hidden ${className}`}>
      {hero.headshot ? (
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${hero.headshot}')` }}
        />
      ) : (
        <div className="absolute inset-0 bg-neutral-100 flex flex-col items-center justify-center">
          <div
            className="w-24 h-24 lg:w-32 lg:h-32 rounded-full flex items-center justify-center text-3xl lg:text-4xl font-serif text-white mb-4"
            style={{ backgroundColor: accentColor }}
          >
            {consultant.name.split(" ").map((n) => n[0]).join("")}
          </div>
          {showNotes && (
            <p className="text-sm text-amber-600 font-medium">Photo needed</p>
          )}
        </div>
      )}
      <div className="absolute inset-0 bg-grain opacity-20 mix-blend-overlay" />
    </div>
  );

  return (
    <section className="relative min-h-screen flex flex-col bg-[#FFFCF8]">
      {/* Desktop: Side-by-side layout */}
      <div className="hidden lg:grid lg:grid-cols-12 h-full flex-1 min-h-screen">
        {/* Left: Typography & Content */}
        <div className="lg:col-span-7 flex flex-col justify-center px-12 py-24 relative border-r border-neutral-200">
          <div className="relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <span className="inline-block px-3 py-1 border border-neutral-900 rounded-full text-xs font-medium tracking-wide uppercase mb-6">
                {consultant.role}
              </span>

              <h1 className="text-6xl xl:text-7xl 2xl:text-8xl font-serif font-light text-neutral-900 mb-8 leading-[0.95] tracking-tight refined-heading">
                {renderHeadline()}
              </h1>

              <p className="text-xl font-sans text-neutral-600 max-w-xl leading-relaxed mb-10">
                {hero.subtext}
              </p>

              <motion.a
                href="#contact"
                className="inline-flex items-center gap-3 text-lg font-medium border-b-2 border-neutral-900 pb-1 hover:text-neutral-600 hover:border-neutral-600 transition-colors"
                whileHover={{ x: 10 }}
              >
                {hero.ctaText}
                <motion.svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </motion.a>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-x-12 gap-y-8 border-t border-neutral-200 pt-8">
              {hero.stats
                .filter(s => !s.label.toLowerCase().includes('recommendation'))
                .filter(s => showNotes || !s.isPlaceholder)
                .slice(0, 2).map((stat, i) => (
                <div key={i}>
                  <div className="text-4xl font-serif italic mb-1">{stat.value}{stat.suffix}</div>
                  <div className="text-xs font-sans uppercase tracking-widest text-neutral-500">{stat.label}</div>
                </div>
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

        {/* Right: Image */}
        <ImageBlock className="lg:col-span-5 h-auto" />
      </div>

      {/* Mobile: Stacked layout with image between title and CTA */}
      <div className="flex flex-col lg:hidden min-h-screen">
        {/* Title section */}
        <div className="px-6 pt-24 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-3 py-1 border border-neutral-900 rounded-full text-xs font-medium tracking-wide uppercase mb-6">
              {consultant.role}
            </span>

            <h1 className="text-4xl sm:text-5xl font-serif font-light text-neutral-900 leading-[1] tracking-tight refined-heading">
              {renderHeadline()}
            </h1>
          </motion.div>
        </div>

        {/* Image - between title and CTA on mobile */}
        <ImageBlock className="h-[45vh] sm:h-[50vh]" />

        {/* CTA and Stats */}
        <div className="px-6 py-10 flex-1 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-lg sm:text-xl font-sans text-neutral-600 leading-relaxed mb-8">
              {hero.subtext}
            </p>

            <motion.a
              href="#contact"
              className="inline-flex items-center gap-3 text-base font-medium border-b-2 border-neutral-900 pb-1 hover:text-neutral-600 hover:border-neutral-600 transition-colors mb-10"
              whileHover={{ x: 10 }}
            >
              {hero.ctaText}
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </motion.a>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-neutral-200 pt-8">
              {hero.stats
                .filter(s => !s.label.toLowerCase().includes('recommendation'))
                .filter(s => showNotes || !s.isPlaceholder)
                .slice(0, 2).map((stat, i) => (
                <div key={i}>
                  <div className="text-3xl sm:text-4xl font-serif italic mb-1">{stat.value}{stat.suffix}</div>
                  <div className="text-[10px] sm:text-xs font-sans uppercase tracking-widest text-neutral-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
