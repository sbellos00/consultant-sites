"use client";

import type { ConsultantInfo } from "@/lib/consultant-template/types";

interface FooterProps {
  consultant: ConsultantInfo;
  accentColor?: string;
}

export function Footer({ consultant, accentColor = "#c45d35" }: FooterProps) {
  return (
    <footer className="py-8 px-4 sm:px-6 md:px-12 bg-stone-800 border-t border-stone-700">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-stone-400 text-sm text-center sm:text-left">
          © {new Date().getFullYear()} {consultant.name}. All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          {consultant.linkedin && (
            <a
              href={consultant.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-stone-400 hover:text-white transition-colors text-sm"
            >
              LinkedIn
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}

