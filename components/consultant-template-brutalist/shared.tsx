"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion";
import type { ContentStatus, SectionMeta } from "@/lib/consultant-template/types";

// =====================================
// PREVIEW MODE CONTEXT
// =====================================

export const PreviewContext = createContext({ showNotes: true });

export function usePreviewMode() {
  return useContext(PreviewContext);
}

// =====================================
// BRUTALIST ANIMATION CONFIGS
// =====================================

export const brutalSpring = {
  type: "spring" as const,
  stiffness: 400,
  damping: 35,
};

export const brutalSnap = {
  duration: 0.4,
  ease: [0.6, 0.01, 0.05, 0.95] as const,
};

export const brutalSlow = {
  duration: 0.8,
  ease: [0.22, 1, 0.36, 1] as const,
};

export const brutalStagger = {
  staggerChildren: 0.06,
};

// =====================================
// PREVIEW BANNER
// =====================================

// Caldera brand blue - always used for preview notes
const CALDERA_BLUE = "#1400ff";

export function PreviewBanner({
  showNotes,
  setShowNotes,
}: {
  showNotes: boolean;
  setShowNotes: (v: boolean) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={brutalSnap}
      className="fixed bottom-6 right-6 z-[100]"
    >
      <button
        onClick={() => setShowNotes(!showNotes)}
        className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-mono uppercase tracking-wider border-2 transition-all duration-200 cursor-pointer"
        style={{
          backgroundColor: showNotes ? CALDERA_BLUE : "white",
          color: showNotes ? "white" : "black",
          borderColor: showNotes ? CALDERA_BLUE : "black",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          {showNotes ? (
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
          ) : (
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24 M1 1l22 22" />
          )}
        </svg>
        {showNotes ? "Notes" : "Notes"}
      </button>
    </motion.div>
  );
}

// =====================================
// SECTION STATUS
// =====================================

export function SectionStatus({
  status,
  note,
  dark = false,
}: {
  status: ContentStatus;
  note: string;
  dark?: boolean;
}) {
  const { showNotes } = usePreviewMode();

  if (!showNotes || !note) return null;

  const colors = dark
    ? {
        ready: "text-emerald-400 border-emerald-400",
        inferred: "text-cyan-400 border-cyan-400",
        placeholder: "text-amber-400 border-amber-400",
      }
    : {
        ready: "text-emerald-600 border-emerald-600",
        inferred: "text-cyan-600 border-cyan-600",
        placeholder: "text-amber-600 border-amber-600",
      };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider px-3 py-1.5 border ${colors[status]}`}
    >
      <span className={`w-2 h-2 ${
        status === "ready" ? "bg-emerald-500" : status === "inferred" ? "bg-cyan-500" : "bg-amber-500"
      }`} />
      {note}
    </motion.div>
  );
}

// =====================================
// CONTENT NOTE
// =====================================

export function ContentNote({
  status,
  title,
  children,
  dark = false,
}: {
  status: ContentStatus;
  title: string;
  children: React.ReactNode;
  dark?: boolean;
}) {
  const { showNotes } = usePreviewMode();

  if (!showNotes) return null;

  const colors = dark
    ? {
        ready: "border-emerald-400 text-emerald-300",
        inferred: "border-cyan-400 text-cyan-300",
        placeholder: "border-amber-400 text-amber-300",
      }
    : {
        ready: "border-emerald-600 text-emerald-700",
        inferred: "border-cyan-600 text-cyan-700",
        placeholder: "border-amber-600 text-amber-700",
      };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-4 border-l-4 mt-8 ${colors[status]} ${dark ? "bg-white/5" : "bg-black/5"}`}
    >
      <div className="font-mono text-[13px] uppercase tracking-wider mb-1">{title}</div>
      <div className="text-[14px] leading-relaxed opacity-80">{children}</div>
    </motion.div>
  );
}

// =====================================
// META NOTE (AI Commentary)
// =====================================

export function MetaNote({
  meta,
  status,
  dark = false,
}: {
  meta?: SectionMeta;
  status: ContentStatus;
  dark?: boolean;
}) {
  const { showNotes } = usePreviewMode();

  if (!showNotes || !meta) return null;

  const colors = dark
    ? {
        ready: "border-emerald-400 text-emerald-300",
        inferred: "border-cyan-400 text-cyan-300",
        placeholder: "border-amber-400 text-amber-300",
      }
    : {
        ready: "border-emerald-600 text-emerald-700",
        inferred: "border-cyan-600 text-cyan-700",
        placeholder: "border-amber-600 text-amber-700",
      };

  // Simple string format
  if (typeof meta === "string") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`p-4 border-l-4 mt-6 ${colors[status]} ${dark ? "bg-white/5" : "bg-black/5"}`}
      >
        <div className="text-[14px] leading-relaxed opacity-80">{meta}</div>
      </motion.div>
    );
  }

  // Full format with rationale, alternatives, ask
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-4 border-l-4 mt-6 ${colors[status]} ${dark ? "bg-white/5" : "bg-black/5"}`}
    >
      <div className="space-y-3">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider opacity-60 mb-1">Rationale</div>
          <div className="text-[14px] leading-relaxed">{meta.rationale}</div>
        </div>
        {meta.alternatives && meta.alternatives.length > 0 && (
          <div>
            <div className="font-mono text-[11px] uppercase tracking-wider opacity-60 mb-1">Alternatives</div>
            <ul className="text-[14px] leading-relaxed space-y-1">
              {meta.alternatives.map((alt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="opacity-50">•</span>
                  <span>{alt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className={`pt-3 border-t ${dark ? "border-white/10" : "border-black/10"}`}>
          <div className="font-mono text-[11px] uppercase tracking-wider opacity-60 mb-1">Question for you</div>
          <div className="text-[14px] leading-relaxed font-medium">{meta.ask}</div>
        </div>
      </div>
    </motion.div>
  );
}

// =====================================
// SECTION INDEX - Editorial numbering
// =====================================

export function SectionIndex({
  index,
  dark = false,
}: {
  index: string;
  dark?: boolean;
}) {
  return (
    <span className={`font-mono text-[12px] tracking-wider ${dark ? "text-white/40" : "text-black/40"}`}>
      [{index}]
    </span>
  );
}

// =====================================
// SCROLL REVEAL
// =====================================

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  const initialState = {
    up: { opacity: 0, y: 60 },
    left: { opacity: 0, x: -60 },
    right: { opacity: 0, x: 60 },
  };

  return (
    <motion.div
      ref={ref}
      initial={initialState[direction]}
      animate={isInView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ ...brutalSlow, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// =====================================
// BRUTALIST DIVIDER
// =====================================

export function BrutalDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div className={`h-px w-full ${dark ? "bg-white/20" : "bg-black/20"}`} />
  );
}

// =====================================
// MARQUEE TEXT
// =====================================

export function MarqueeText({
  text,
  speed = 30,
  dark = false,
}: {
  text: string;
  speed?: number;
  dark?: boolean;
}) {
  return (
    <div className="overflow-hidden whitespace-nowrap">
      <motion.div
        animate={{ x: [0, -1000] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className={`inline-flex gap-16 text-[12px] font-mono uppercase tracking-[0.3em] ${
          dark ? "text-white/30" : "text-black/30"
        }`}
      >
        {Array(10).fill(text).map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </motion.div>
    </div>
  );
}

// =====================================
// SMOOTH SCROLL
// =====================================

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    import("lenis").then(({ default: Lenis }) => {
      const lenis = new Lenis({
        duration: 1.0,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => lenis.destroy();
    });
  }, []);

  return <>{children}</>;
}

// =====================================
// ICONS - Minimal brutalist style
// =====================================

export function getIconByKeyword(keyword: string) {
  const iconClass = "w-6 h-6 stroke-[2.5]";
  
  switch (keyword) {
    case "clock":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case "users":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "refresh":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M23 4v6h-6M1 20v-6h6" />
          <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
        </svg>
      );
    case "target":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "chart":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M18 20V10M12 20V4M6 20v-6" />
        </svg>
      );
    case "shield":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    default:
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );
  }
}

