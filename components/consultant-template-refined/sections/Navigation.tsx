"use client";

import { useState, useEffect } from "react";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";

interface NavigationProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Navigation({ consultant, hero, accentColor = "#2E5C55" }: NavigationProps) {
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
        isScrolled ? "bg-[#FFFCF8] border-b border-neutral-900" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
        <span className="text-xl font-serif italic text-neutral-900 tracking-tight">
          {consultant.name}
        </span>
        <a
          href="#contact"
          className="text-sm font-medium text-neutral-900 hover:text-neutral-600 transition-colors uppercase tracking-widest border-b border-transparent hover:border-neutral-900"
        >
          {hero.ctaText}
        </a>
      </div>
    </nav>
  );
}
