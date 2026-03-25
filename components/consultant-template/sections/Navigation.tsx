"use client";

import { useState, useEffect } from "react";
import type { ConsultantInfo } from "@/lib/consultant-template/types";

interface NavigationProps {
  consultant: ConsultantInfo;
}

export function Navigation({ consultant }: NavigationProps) {
  const [isOverWhite, setIsOverWhite] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const navbarHeight = 80;

      setIsScrolled(window.scrollY > 50);

      const servicesSection = document.querySelector("section.bg-white");
      let isInServices = false;
      if (servicesSection) {
        const rect = servicesSection.getBoundingClientRect();
        isInServices = rect.top < navbarHeight && rect.bottom > 0;
      }

      const contactSection = document.getElementById("contact");
      let isInContact = false;
      if (contactSection) {
        const contactRect = contactSection.getBoundingClientRect();
        isInContact = contactRect.top < navbarHeight && contactRect.bottom > 0;
      }

      setIsOverWhite(isInServices || isInContact);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? isOverWhite
            ? "bg-white/90 backdrop-blur-md shadow-sm"
            : "bg-neutral-900/90 backdrop-blur-md shadow-sm"
          : ""
      }`}
    >
      <div className="px-4 sm:px-6 md:px-12 py-3 sm:py-5 flex justify-between items-center">
        <span
          className={`text-lg sm:text-xl md:text-2xl font-serif transition-colors duration-300 ${
            isOverWhite ? "text-black/80" : "text-white/80"
          }`}
        >
          {consultant.name}
        </span>
        <a
          href="#contact"
          className={`px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base font-serif italic rounded-full backdrop-blur-sm border transition-all duration-300 ${
            isOverWhite
              ? "text-black/90 hover:text-black bg-black/5 hover:bg-black/10 border-black/10 hover:border-black/20"
              : "text-white/90 hover:text-white bg-white/5 hover:bg-white/10 border-white/10 hover:border-white/20"
          }`}
        >
          Let's Talk
        </a>
      </div>
    </nav>
  );
}

