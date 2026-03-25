"use client";

import type { ConsultantInfo } from "@/lib/consultant-template/types";

interface FooterProps {
  consultant: ConsultantInfo;
}

export function Footer({ consultant }: FooterProps) {
  return (
    <footer className="py-12 px-6 sm:px-10 lg:px-16 bg-white border-t-2 border-black">
      <div className="max-w-[1600px] mx-auto">
        {/* Top row */}
        <div className="grid md:grid-cols-2 gap-8 pb-8 border-b border-black/10">
          {/* Left: Name/Logo */}
          <div>
            <span className="text-[24px] sm:text-[32px] font-bold text-black tracking-tight">
              {consultant.name.split(" ")[0]}
              <span className="text-black/30">®</span>
            </span>
          </div>

          {/* Right: Navigation */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 md:justify-end">
            <a href="#services" className="font-mono text-[12px] uppercase tracking-wider text-black/60 hover:text-black transition-colors">
              Services
            </a>
            <a href="#process" className="font-mono text-[12px] uppercase tracking-wider text-black/60 hover:text-black transition-colors">
              Process
            </a>
            <a href="#work" className="font-mono text-[12px] uppercase tracking-wider text-black/60 hover:text-black transition-colors">
              Work
            </a>
            <a href="#about" className="font-mono text-[12px] uppercase tracking-wider text-black/60 hover:text-black transition-colors">
              About
            </a>
            <a href="#contact" className="font-mono text-[12px] uppercase tracking-wider text-black hover:text-black/60 transition-colors">
              Contact
            </a>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-8">
          <p className="font-mono text-[11px] uppercase tracking-wider text-black/40">
            © {new Date().getFullYear()} {consultant.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {consultant.linkedin && (
              <a
                href={consultant.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] uppercase tracking-wider text-black/40 hover:text-black transition-colors"
              >
                LinkedIn →
              </a>
            )}
            {consultant.email && (
              <a
                href={`mailto:${consultant.email}`}
                className="font-mono text-[11px] uppercase tracking-wider text-black/40 hover:text-black transition-colors"
              >
                Email →
              </a>
            )}
          </div>
        </div>

        {/* Credit line */}
        <div className="mt-8 pt-8 border-t border-black/10 text-center">
          <p className="font-mono text-[10px] uppercase tracking-wider text-black/30">
            Built with precision
          </p>
        </div>
      </div>
    </footer>
  );
}


