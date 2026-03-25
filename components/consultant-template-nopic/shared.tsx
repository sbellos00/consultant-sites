"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, animate } from "framer-motion";
import NumberFlow from "@number-flow/react";
import type { ContentStatus, SectionMeta } from "@/lib/consultant-template/types";

// =====================================
// NOPIC AESTHETIC THEME
// =====================================
// Colors: Neutral-900 (#171717), Neutral-100 (#f5f5f5), White
// Typography: Inter (headings + body) — clean, geometric sans-serif
// No photos — typography and layout carry the design

export const PreviewContext = createContext({ showNotes: true });

export function usePreviewMode() {
  return useContext(PreviewContext);
}

// =====================================
// PREVIEW COMPONENTS
// =====================================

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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-4 z-[100]"
    >
      <button
        onClick={() => setShowNotes(!showNotes)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium shadow-lg transition-all cursor-pointer"
        style={{
          backgroundColor: showNotes ? CALDERA_BLUE : "#fafafa",
          color: showNotes ? "white" : "#171717",
          border: showNotes ? "none" : "1px solid #e5e5e5",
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

/**
 * Nopic-specific banner — tells the viewer this template is used because no photo was found
 */
export function NopicBanner({ showNotes }: { showNotes: boolean }) {
  if (!showNotes) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] max-w-lg w-[calc(100%-2rem)]"
    >
      <div className="flex items-start gap-3 px-5 py-4 rounded-xl bg-amber-50 border border-amber-200 shadow-lg">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#d97706" strokeWidth="2" className="shrink-0 mt-0.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4M12 16h.01" />
        </svg>
        <div>
          <p className="text-sm font-semibold text-amber-900">No photo layout</p>
          <p className="text-sm text-amber-700 mt-0.5">
            We couldn&apos;t find a photo for this consultant, so we switched to this text-focused layout. With a real photo, the site would look much more trustworthy and beautiful.
          </p>
        </div>
      </div>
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
    ready: "bg-emerald-50 border-emerald-200 text-emerald-800",
    inferred: "bg-sky-50 border-sky-200 text-sky-800",
    placeholder: "bg-amber-50 border-amber-200 text-amber-800",
  };

  const darkColors = {
    ready: "bg-emerald-900/30 border-emerald-700/50 text-emerald-200",
    inferred: "bg-sky-900/30 border-sky-700/50 text-sky-200",
    placeholder: "bg-amber-900/30 border-amber-700/50 text-amber-200",
  };

  const colors = onDark ? darkColors : lightColors;

  const statusIndicators = {
    ready: "bg-emerald-500",
    inferred: "bg-sky-500",
    placeholder: "bg-amber-500",
  };

  if (inline) {
    return (
      <span className="relative inline-block">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm border ${colors[status]} cursor-pointer hover:opacity-90 transition-opacity font-medium`}
        >
          <span className={`w-2 h-2 rounded-full ${statusIndicators[status]}`} />
          {title}
        </button>
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 4, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.95 }}
              className="absolute z-50 top-full left-0 mt-2 w-80 p-4 bg-white border border-neutral-200 rounded-lg shadow-xl text-sm text-neutral-700 leading-relaxed"
            >
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-2 right-2 text-neutral-400 hover:text-neutral-600 text-lg leading-none p-1 cursor-pointer"
              >
                x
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
      className={`p-4 rounded-lg border ${colors[status]} my-4`}
    >
      <div className="flex items-start gap-3">
        <span className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${statusIndicators[status]}`} />
        <div>
          <div className="font-medium text-base mb-1.5">{title}</div>
          <div className="text-sm leading-relaxed opacity-80">{children}</div>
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

  if (!showNotes || !note) return null;

  const lightColors = {
    ready: "text-emerald-700 bg-emerald-50 border-emerald-200",
    inferred: "text-sky-700 bg-sky-50 border-sky-200",
    placeholder: "text-amber-700 bg-amber-50 border-amber-200",
  };

  const darkColors = {
    ready: "text-emerald-300 bg-emerald-900/30 border-emerald-700/50",
    inferred: "text-sky-300 bg-sky-900/30 border-sky-700/50",
    placeholder: "text-amber-300 bg-amber-900/30 border-amber-700/50",
  };

  const colors = onDark ? darkColors : lightColors;

  const icons = {
    ready: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    ),
    inferred: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 16v-4M12 8h.01" />
      </svg>
    ),
    placeholder: (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
    ready: "bg-emerald-50 border-emerald-200 text-emerald-800",
    inferred: "bg-sky-50 border-sky-200 text-sky-800",
    placeholder: "bg-amber-50 border-amber-200 text-amber-800",
  };

  const darkColors = {
    ready: "bg-emerald-900/30 border-emerald-700/50 text-emerald-200",
    inferred: "bg-sky-900/30 border-sky-700/50 text-sky-200",
    placeholder: "bg-amber-900/30 border-amber-700/50 text-amber-200",
  };

  const colors = onDark ? darkColors : lightColors;

  if (typeof meta === "string") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`p-4 rounded-lg border mt-6 ${colors[status]}`}
      >
        <div className="text-sm leading-relaxed opacity-80">{meta}</div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-4 rounded-lg border mt-6 ${colors[status]}`}
    >
      <div className="space-y-3">
        <div>
          <div className="font-medium text-[13px] uppercase tracking-wide opacity-60 mb-1">Rationale</div>
          <div className="text-sm leading-relaxed">{meta.rationale}</div>
        </div>
        {meta.alternatives && meta.alternatives.length > 0 && (
          <div>
            <div className="font-medium text-[13px] uppercase tracking-wide opacity-60 mb-1">Alternatives</div>
            <ul className="text-sm leading-relaxed space-y-1">
              {meta.alternatives.map((alt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="opacity-50">-</span>
                  <span>{alt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className={`pt-3 border-t ${onDark ? "border-white/10" : "border-black/10"}`}>
          <div className="font-medium text-[13px] uppercase tracking-wide opacity-60 mb-1">Question for you</div>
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
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
};

export const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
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
          <div className={`text-4xl sm:text-5xl font-bold mb-1 ${dark ? "text-white/20" : "text-neutral-200"}`}>
            --
          </div>
          <div className="text-xs tracking-widest text-rose-400/70 uppercase font-medium">
            {label}
          </div>
        </>
      ) : (
        <>
          <div className={`text-4xl sm:text-5xl font-bold mb-1 tracking-tight ${dark ? "text-white" : "text-neutral-900"}`}>
            <NumberFlow value={displayValue} prefix={prefix} suffix={suffix} />
          </div>
          <div className={`text-xs tracking-widest uppercase font-medium ${dark ? "text-white/50" : "text-neutral-500"}`}>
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

      return () => {
        lenis.destroy();
      };
    });
  }, []);

  return <>{children}</>;
}
