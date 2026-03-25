"use client";

import { useState, useEffect } from "react";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";

interface NavigationProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Navigation({ consultant, hero, accentColor = "#c45d35" }: NavigationProps) {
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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "bg-[#faf7f2]/95 backdrop-blur-md shadow-sm" : ""
      }`}
    >
      <div className="px-4 sm:px-6 md:px-12 py-4 sm:py-6 flex justify-between items-center">
        <span className="text-lg sm:text-xl md:text-2xl font-serif text-stone-800 tracking-tight">
          {consultant.name}
        </span>
        <a
          href="#contact"
          className="px-5 sm:px-7 py-2.5 sm:py-3 text-sm sm:text-base font-medium rounded-full transition-all duration-300 text-white hover:opacity-90"
          style={{ backgroundColor: accentColor }}
        >
          {hero.ctaText}
        </a>
      </div>
    </nav>
  );
}

