"use client";

import { useState, useEffect } from "react";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";

interface NavigationProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Navigation({ consultant, hero, accentColor = "#292524" }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-amber-50/90 backdrop-blur-md border-b border-amber-200/50" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <span
          className="text-xl md:text-2xl font-medium text-stone-800 tracking-tight"
          style={{ fontFamily: '"ITC Garamond Condensed", Georgia, serif' }}
        >
          {consultant.name}
        </span>
        <a
          href="#contact"
          className="px-5 py-2 text-sm font-medium rounded-full transition-all duration-300 text-white hover:opacity-90"
          style={{ backgroundColor: accentColor }}
        >
          {hero.ctaText}
        </a>
      </div>
    </nav>
  );
}
