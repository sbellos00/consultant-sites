"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";
import { ContentNote, MetaNote, usePreviewMode, appleSlow } from "../shared";
import { getHeroNote } from "@/lib/consultant-template/preview-helpers";

/**
 * Parse headline with {accent}text{/accent} and {br} markers
 */
function parseHeadline(headline: string) {
  const segments: { text: string; isAccent: boolean }[] = [];
  const pattern = /\{accent\}(.*?)\{\/accent\}|\{br\}/g;

  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(headline)) !== null) {
    // Add text before match
    if (match.index > lastIndex) {
      segments.push({ text: headline.slice(lastIndex, match.index), isAccent: false });
    }

    if (match[0] === "{br}") {
      segments.push({ text: "\n", isAccent: false });
    } else if (match[1]) {
      segments.push({ text: match[1], isAccent: true });
    }

    lastIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (lastIndex < headline.length) {
    segments.push({ text: headline.slice(lastIndex), isAccent: false });
  }

  return segments;
}

interface HeroProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Hero({ consultant, hero, accentColor = "#0071e3" }: HeroProps) {
  const { showNotes } = usePreviewMode();

  // Filter out placeholders when notes are off, and always filter out "recommendations" stats
  const visibleStats = hero.stats
    .filter(s => !s.label.toLowerCase().includes('recommendation'))
    .filter(s => showNotes || !s.isPlaceholder);

  return (
    <section className="relative bg-black overflow-hidden">
      
      {/* Split layout - text left, image right */}
      <div className="min-h-[90vh] grid grid-cols-1 lg:grid-cols-2 items-center max-w-[1400px] mx-auto">
        {/* Left: Text */}
        <div className="flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-20 py-20 lg:py-32 order-2 lg:order-1 z-10">
          <div className="max-w-[720px]">
            {/* Eyebrow */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...appleSlow, delay: 0.2 }}
              className="text-[15px] sm:text-[17px] font-semibold text-[#86868b] mb-6 tracking-wide uppercase"
            >
              {consultant.role}
            </motion.p>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...appleSlow, delay: 0.3 }}
              className="text-[32px] sm:text-[40px] lg:text-[48px] xl:text-[56px] font-semibold text-[#f5f5f7] leading-[1.08] tracking-tight mb-8"
            >
              {hero.headline ? (
                parseHeadline(hero.headline).map((segment, i) =>
                  segment.text === "\n" ? (
                    <br key={i} />
                  ) : segment.isAccent ? (
                    <span key={i} style={{ color: accentColor }}>{segment.text}</span>
                  ) : (
                    <span key={i}>{segment.text}</span>
                  )
                )
              ) : (
                <span className="text-[#86868b]">Headline needed</span>
              )}
            </motion.h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...appleSlow, delay: 0.4 }}
              className="text-[19px] sm:text-[21px] text-[#86868b] leading-relaxed font-medium mb-10 max-w-[540px]"
            >
              {hero.subtext}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...appleSlow, delay: 0.5 }}
              className="flex flex-wrap items-center gap-6"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-[17px] font-medium text-white rounded-full transition-all duration-300 transform hover:scale-[1.02] hover:brightness-110"
                style={{ backgroundColor: accentColor }}
              >
                {hero.ctaText}
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-1 text-[17px] font-medium hover:underline transition-all group"
                style={{ color: accentColor }}
              >
                Learn more
                <svg className="w-4 h-4 mt-0.5 transform group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </motion.div>

            {/* Credibility Bar */}
            {hero.credibilityBar && (hero.credibilityBar.logos.length > 0 || hero.credibilityBar.affiliations.length > 0) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...appleSlow, delay: 0.6 }}
                className="mt-12 pt-8 border-t border-[#424245]"
              >
                {hero.credibilityBar.logos.length > 0 && (
                  <div className="flex flex-wrap items-center gap-6 mb-4">
                    <span className="text-[13px] text-[#86868b] uppercase tracking-wide">Experience at</span>
                    {hero.credibilityBar.logos.map((logo, i) => (
                      <span key={i} className="text-[15px] text-[#f5f5f7] font-medium">{logo}</span>
                    ))}
                  </div>
                )}
                {hero.credibilityBar.affiliations.length > 0 && (
                  <div className="flex flex-wrap items-center gap-4">
                    {hero.credibilityBar.affiliations.map((aff, i) => (
                      <span key={i} className="text-[13px] text-[#86868b] px-3 py-1 rounded-full border border-[#424245]">{aff}</span>
                    ))}
                  </div>
                )}
                {showNotes && hero.credibilityBar.isPlaceholder && (
                  <ContentNote status="inferred" title="Credibility Bar" dark>
                    Verify these organizations
                  </ContentNote>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Right: Portrait headshot with rounded square */}
        <div className="relative order-1 lg:order-2 flex items-center justify-center py-12 lg:py-0 px-6 lg:pr-20">
          {hero.headshot ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ ...appleSlow, delay: 0.3 }}
              className="relative w-full max-w-[500px] aspect-[4/5] rounded-[28px] overflow-hidden bg-[#1d1d1f]"
            >
              <img
                src={hero.headshot}
                alt={consultant.name}
                className="w-full h-full object-cover"
              />
            </motion.div>
          ) : (
            <div className="w-full max-w-[500px] aspect-[4/5] bg-[#1d1d1f] rounded-[28px] flex flex-col items-center justify-center">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center text-3xl font-semibold mb-3"
                style={{ backgroundColor: `${accentColor}33`, borderColor: `${accentColor}4d`, color: `${accentColor}99`, border: '2px solid' }}
              >
                {consultant.name.split(" ").map((n) => n[0]).join("")}
              </div>
              {showNotes && (
                <p className="text-sm text-amber-500 font-medium">Photo needed</p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Stats bar */}
      {visibleStats.length > 0 && (
        <div className="bg-black border-t border-[#424245]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-12 lg:px-20 py-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
              {visibleStats.map((stat, i) => (
                <div key={i} className="flex flex-col gap-2">
                  {stat.isPlaceholder ? (
                    <>
                      <div className="text-[40px] font-semibold text-[#424245] leading-none">
                        --
                      </div>
                      <div className="text-[14px] font-semibold text-amber-500">
                        {stat.label}
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-[40px] font-semibold text-[#f5f5f7] leading-none tracking-tight">
                        {stat.prefix}{stat.value}{stat.suffix}
                      </div>
                      <div className="text-[14px] font-semibold text-[#86868b]">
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
                <ContentNote status={hero.status} title={note.title} dark>
                  {note.message}
                </ContentNote>
              ) : null;
            })()}
            <MetaNote meta={hero._meta} status={hero.status} dark />
          </div>
        </div>
      )}
    </section>
  );
}
