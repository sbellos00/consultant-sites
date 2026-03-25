"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";

interface NavigationProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Navigation({ consultant, hero, accentColor = "#FF5722" }: NavigationProps) {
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
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-4 flex justify-between items-center">
        <span className="text-xl font-bold text-white tracking-tight">
          {consultant.name}
        </span>
        <a
          href="#contact"
          className="px-4 py-1.5 text-sm font-medium rounded-full transition-all text-white hover:opacity-90"
          style={{ backgroundColor: accentColor }}
        >
          {hero.ctaText}
        </a>
      </div>
    </motion.nav>
  );
}
