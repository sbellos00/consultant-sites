"use client";

import type { ConsultantInfo } from "@/lib/consultant-template/types";

interface FooterProps {
  consultant: ConsultantInfo;
}

export function Footer({ consultant }: FooterProps) {
  return (
    <footer className="py-6 sm:py-8 px-4 sm:px-6 md:px-12 bg-[#0a0a0a] border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
        <div className="text-neutral-500 text-sm text-center sm:text-left">
          © {new Date().getFullYear()} {consultant.name}. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          {consultant.linkedin && (
            <a href={consultant.linkedin} target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-white transition-colors text-sm">
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}

