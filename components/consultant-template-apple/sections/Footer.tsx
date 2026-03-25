"use client";

import type { ConsultantInfo } from "@/lib/consultant-template/types";

interface FooterProps {
  consultant: ConsultantInfo;
  accentColor?: string;
}

export function Footer({ consultant, accentColor = "#0071e3" }: FooterProps) {
  return (
    <footer className="py-10 px-6 sm:px-12 lg:px-24 bg-[#f5f5f7] border-t border-black/5">
      <div className="max-w-[1400px] mx-auto">
        {/* Top row - Navigation */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 pb-6 border-b border-black/5">
          <span className="text-[14px] font-medium text-[#1d1d1f]">{consultant.name}</span>
          <div className="flex flex-wrap gap-6">
            <a href="#services" className="text-[12px] text-[#86868b] hover:text-[#1d1d1f] transition-colors">
              Services
            </a>
            <a href="#process" className="text-[12px] text-[#86868b] hover:text-[#1d1d1f] transition-colors">
              Process
            </a>
            <a href="#work" className="text-[12px] text-[#86868b] hover:text-[#1d1d1f] transition-colors">
              Work
            </a>
            <a href="#about" className="text-[12px] text-[#86868b] hover:text-[#1d1d1f] transition-colors">
              About
            </a>
            <a href="#contact" className="text-[12px] text-[#86868b] hover:text-[#1d1d1f] transition-colors">
              Contact
            </a>
          </div>
        </div>

        {/* Bottom row - Legal */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6">
          <p className="text-[12px] text-[#86868b]">
            © {new Date().getFullYear()} {consultant.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            {consultant.linkedin && (
              <a
                href={consultant.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12px] text-[#86868b] hover:text-[#1d1d1f] transition-colors"
              >
                LinkedIn
              </a>
            )}
            {consultant.email && (
              <a
                href={`mailto:${consultant.email}`}
                className="text-[12px] text-[#86868b] hover:text-[#1d1d1f] transition-colors"
              >
                Email
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
