"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { ConsultantInfo, HeroData } from "@/lib/consultant-template/types";

interface NavigationProps {
  consultant: ConsultantInfo;
  hero: HeroData;
  accentColor?: string;
}

export function Navigation({ consultant, hero, accentColor = "#1a1a1a" }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/90 backdrop-blur-md border-b border-neutral-200" : ""
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="text-sm font-semibold tracking-wide uppercase text-neutral-900">
          {consultant.name}
        </span>
        <a
          href="#contact"
          className="text-sm font-medium px-5 py-2 rounded-full text-white transition-opacity hover:opacity-90"
          style={{ backgroundColor: accentColor }}
        >
          {hero.ctaText || "Get in Touch"}
        </a>
      </div>
    </motion.nav>
  );
}
