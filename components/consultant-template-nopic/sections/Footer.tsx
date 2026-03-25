"use client";

import type { ConsultantInfo } from "@/lib/consultant-template/types";

interface FooterProps {
  consultant: ConsultantInfo;
  accentColor?: string;
}

export function Footer({ consultant }: FooterProps) {
  return (
    <footer className="py-8 px-6 bg-white border-t border-neutral-200">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-sm text-neutral-400">
          &copy; {new Date().getFullYear()} {consultant.name}
        </span>
        <div className="flex items-center gap-6">
          {consultant.linkedin && (
            <a
              href={consultant.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              LinkedIn
            </a>
          )}
          {consultant.email && (
            <a
              href={`mailto:${consultant.email}`}
              className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors"
            >
              Email
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
