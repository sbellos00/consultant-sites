"use client";

import { motion } from "framer-motion";
import type { ConsultantInfo } from "@/lib/consultant-template/types";

interface FooterProps {
  consultant: ConsultantInfo;
  accentColor?: string;
}

export function Footer({ consultant, accentColor = "#A28F7A" }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 bg-[#FDF8F3] border-t border-stone-200">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo / Name */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            className="text-xl font-bold text-stone-800"
          >
            {consultant.name.split(" ")[0]}
            <span style={{ color: accentColor }}>.</span>
          </motion.a>

          {/* Navigation */}
          <nav className="flex flex-wrap items-center justify-center gap-6">
            <a href="#services" className="text-sm text-stone-600 hover:text-stone-900 transition-colors">
              Services
            </a>
            <a href="#about" className="text-sm text-stone-600 hover:text-stone-900 transition-colors">
              About
            </a>
            <a href="#work" className="text-sm text-stone-600 hover:text-stone-900 transition-colors">
              Work
            </a>
            <a href="#contact" className="text-sm text-stone-600 hover:text-stone-900 transition-colors">
              Contact
            </a>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-stone-500">
            © {currentYear} {consultant.name}
          </p>
        </div>

        {/* Caldera credit */}
        <div className="mt-8 pt-8 border-t border-stone-200 text-center">
          <p className="text-xs text-stone-400">
            Website crafted with care by{" "}
            <a
              href="https://caldera.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-stone-600 transition-colors"
              style={{ color: accentColor }}
            >
              Caldera
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
