"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, animate } from "framer-motion";
import NumberFlow from "@number-flow/react";
import type { ContentStatus, SectionMeta } from "@/lib/consultant-template/types";

// =====================================
// WARM AESTHETIC THEME
// =====================================
// Colors: Terracotta (#c45d35), Cream (#faf7f2), Warm Gray (#4a4543)
// Typography: Cormorant Garamond (serif) + DM Sans (sans)

export const PreviewContext = createContext({ showNotes: true });

export function usePreviewMode() {
  return useContext(PreviewContext);
}

// =====================================
// PREVIEW COMPONENTS
// =====================================

// Caldera brand blue - always used for preview notes
const CALDERA_BLUE = "#1400ff";

export function PreviewBanner({
  showNotes,
  setShowNotes,
}: {
  showNotes: boolean;
  setShowNotes: (v: boolean) => void;
  accentColor?: string; // Kept for backwards compatibility but no longer used
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-4 z-[100]"
    >
      <button
        onClick={() => setShowNotes(!showNotes)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium shadow-xl backdrop-blur-md transition-all cursor-pointer"
        style={{
          backgroundColor: showNotes ? CALDERA_BLUE : "rgba(250, 247, 242, 0.95)",
          color: showNotes ? "white" : "#4a4543",
          border: showNotes ? "none" : "1px solid rgba(74,69,67,0.15)",
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {showNotes ? (
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
          ) : (
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24 M1 1l22 22" />
          )}
        </svg>
        <span className="sm:hidden">{showNotes ? "Notes On" : "Notes Off"}</span>
        <span className="hidden sm:inline">{showNotes ? "Preview Notes On" : "Preview Notes Off"}</span>
      </button>
    </motion.div>
  );
}

export function ContentNote({
  status,
  title,
  children,
  inline = false,
  onDark = false,
}: {
  status: ContentStatus;
  title: string;
  children: React.ReactNode;
  inline?: boolean;
  onDark?: boolean;
}) {
  const { showNotes } = usePreviewMode();
  const [isOpen, setIsOpen] = useState(false);

  if (!showNotes) return null;

  const lightColors = {
    ready: "bg-emerald-50 border-emerald-300 text-emerald-800",
    inferred: "bg-amber-50 border-amber-300 text-amber-800",
    placeholder: "bg-rose-50 border-rose-300 text-rose-800",
  };

  const darkColors = {
    ready: "bg-emerald-900/30 border-emerald-500/50 text-emerald-200",
    inferred: "bg-amber-900/30 border-amber-500/50 text-amber-200",
    placeholder: "bg-rose-900/30 border-rose-500/50 text-rose-200",
  };

  const colors = onDark ? darkColors : lightColors;

  const lightDotColors = {
    ready: "bg-emerald-500",
    inferred: "bg-amber-500",
    placeholder: "bg-rose-500",
  };

  const darkDotColors = {
    ready: "bg-emerald-400",
    inferred: "bg-amber-400",
    placeholder: "bg-rose-400",
  };

  const dotColors = onDark ? darkDotColors : lightDotColors;

  if (inline) {
    return (
      <span className="relative inline-block">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border ${colors[status]} cursor-pointer hover:opacity-90 transition-opacity font-medium`}
        >
          <span className={`w-2 h-2 rounded-full ${dotColors[status]}`} />
          {title}
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              className="absolute z-50 top-full left-0 mt-2 w-80 p-4 bg-white border border-stone-200 rounded-xl shadow-xl text-sm text-stone-700 leading-relaxed"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-2 right-2 text-stone-400 hover:text-stone-600 text-lg leading-none p-1 cursor-pointer"
              >
                ×
              </button>
              {children}
            </motion.div>
          )}
        </AnimatePresence>
      </span>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-4 rounded-xl border ${colors[status]} my-4`}
    >
      <div className="flex items-start gap-3">
        <span className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${dotColors[status]}`} />
        <div>
          <div className="font-semibold text-base mb-1.5">{title}</div>
          <div className="text-sm leading-relaxed opacity-90">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}

export function SectionStatus({
  status,
  note,
  onDark = false,
}: {
  status: ContentStatus;
  note: string;
  onDark?: boolean;
}) {
  const { showNotes } = usePreviewMode();

  if (!showNotes) return null;

  const lightColors = {
    ready: "text-emerald-700 bg-emerald-50 border-emerald-200",
    inferred: "text-amber-700 bg-amber-50 border-amber-200",
    placeholder: "text-rose-700 bg-rose-50 border-rose-200",
  };

  const darkColors = {
    ready: "text-emerald-300 bg-emerald-900/30 border-emerald-500/40",
    inferred: "text-amber-300 bg-amber-900/30 border-amber-500/40",
    placeholder: "text-rose-300 bg-rose-900/30 border-rose-500/40",
  };

  const colors = onDark ? darkColors : lightColors;

  const icons = {
    ready: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
    inferred: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
    placeholder: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
      </svg>
    ),
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`inline-flex items-center gap-2 text-sm font-medium px-3.5 py-2 rounded-full border ${colors[status]}`}
    >
      {icons[status]}
      <span>{note}</span>
    </motion.div>
  );
}

// =====================================
// META NOTE (AI Commentary)
// =====================================

export function MetaNote({
  meta,
  status,
  onDark = false,
}: {
  meta?: SectionMeta;
  status: ContentStatus;
  onDark?: boolean;
}) {
  const { showNotes } = usePreviewMode();

  if (!showNotes || !meta) return null;

  const lightColors = {
    ready: "bg-emerald-50 border-emerald-300 text-emerald-800",
    inferred: "bg-amber-50 border-amber-300 text-amber-800",
    placeholder: "bg-rose-50 border-rose-300 text-rose-800",
  };

  const darkColors = {
    ready: "bg-emerald-900/30 border-emerald-500/50 text-emerald-200",
    inferred: "bg-amber-900/30 border-amber-500/50 text-amber-200",
    placeholder: "bg-rose-900/30 border-rose-500/50 text-rose-200",
  };

  const colors = onDark ? darkColors : lightColors;

  // Simple string format
  if (typeof meta === "string") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`p-4 rounded-xl border mt-6 ${colors[status]}`}
      >
        <div className="text-sm leading-relaxed opacity-90">{meta}</div>
      </motion.div>
    );
  }

  // Full format with rationale, alternatives, ask
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-4 rounded-xl border mt-6 ${colors[status]}`}
    >
      <div className="space-y-3">
        <div>
          <div className="font-semibold text-[13px] uppercase tracking-wide opacity-60 mb-1">Rationale</div>
          <div className="text-sm leading-relaxed">{meta.rationale}</div>
        </div>
        {meta.alternatives && meta.alternatives.length > 0 && (
          <div>
            <div className="font-semibold text-[13px] uppercase tracking-wide opacity-60 mb-1">Alternatives</div>
            <ul className="text-sm leading-relaxed space-y-1">
              {meta.alternatives.map((alt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="opacity-50">•</span>
                  <span>{alt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className={`pt-3 border-t ${onDark ? "border-white/10" : "border-black/10"}`}>
          <div className="font-semibold text-[13px] uppercase tracking-wide opacity-60 mb-1">Question for you</div>
          <div className="text-sm leading-relaxed font-medium">{meta.ask}</div>
        </div>
      </div>
    </motion.div>
  );
}

// =====================================
// ANIMATION UTILITIES
// =====================================

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export const arrowSlide = {
  rest: { x: 0 },
  hover: { x: 4, transition: { duration: 0.2, ease: "easeOut" as const } },
};

// =====================================
// ANIMATED COMPONENTS
// =====================================

export function AnimatedStat({
  value,
  prefix = "",
  suffix = "",
  label,
  isPlaceholder = false,
  dark = false,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  isPlaceholder?: boolean;
  dark?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });
  const count = useMotionValue(0);
  const { showNotes } = usePreviewMode();

  useEffect(() => {
    if (isPlaceholder) return;
    if (isInView) {
      animate(count, value, {
        duration: 1.5,
        ease: [0.22, 1, 0.36, 1],
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      });
    }
  }, [isInView, value, count, isPlaceholder]);

  if (isPlaceholder && !showNotes) {
    return null;
  }

  return (
    <div ref={ref} className={isPlaceholder ? "relative" : ""}>
      {isPlaceholder ? (
        <>
          <div className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mb-1 sm:mb-2 flex items-center gap-2 ${dark ? "text-white/30" : "text-stone-300"}`}>
            <span className="opacity-60">-</span>
            <span className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-rose-400/60" />
          </div>
          <div className="text-xs tracking-[0.15em] sm:tracking-[0.2em] text-rose-400/70 uppercase font-medium leading-tight">
            {label}
          </div>
        </>
      ) : (
        <>
          <div className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif mb-1 sm:mb-2 ${dark ? "text-white" : "text-stone-800"}`}>
            <NumberFlow value={displayValue} prefix={prefix} suffix={suffix} />
          </div>
          <div className={`text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase font-medium leading-tight ${dark ? "text-white/50" : "text-stone-500"}`}>
            {label}
          </div>
        </>
      )}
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
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);

      return () => {
        lenis.destroy();
      };
    });
  }, []);

  return <>{children}</>;
}

// =====================================
// ICON COMPONENTS
// =====================================

export function getIconByKeyword(keyword: string) {
  switch (keyword) {
    case "clock":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case "users":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "refresh":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "target":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "chart":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 20V10M12 20V4M6 20v-6" />
        </svg>
      );
    case "shield":
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

