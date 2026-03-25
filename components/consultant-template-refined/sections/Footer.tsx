"use client";

import type { ConsultantInfo } from "@/lib/consultant-template/types";

interface FooterProps {
  consultant: ConsultantInfo;
  accentColor?: string;
}

export function Footer({ consultant }: FooterProps) {
  return (
    <footer className="py-8 px-6 bg-neutral-900 border-t border-neutral-800 text-neutral-500 font-mono text-xs uppercase tracking-widest">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <span>
          © {new Date().getFullYear()} {consultant.name}
        </span>
        <div className="flex items-center gap-8">
          {consultant.linkedin && (
            <a
              href={consultant.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          )}
          {consultant.email && (
            <a
              href={`mailto:${consultant.email}`}
              className="hover:text-white transition-colors"
            >
              Email
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
