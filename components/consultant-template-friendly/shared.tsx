"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, animate } from "framer-motion";
import NumberFlow from "@number-flow/react";
import type { ContentStatus, SectionMeta } from "@/lib/consultant-template/types";

// =====================================
// FRIENDLY AESTHETIC THEME
// =====================================
// Colors: Cream (#FDF8F3), Warm Neutral (#A28F7A), Beige (#E9DCCB), Warm Gray (#3D3938)
// Typography: Friendly serif headings + clean sans-serif body
// Key features: Hand-drawn elements, rounded corners, soft shadows, organic shapes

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
  accentColor?: string;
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
          backgroundColor: showNotes ? CALDERA_BLUE : "rgba(253, 248, 243, 0.95)",
          color: showNotes ? "white" : "#3D3938",
          border: showNotes ? "none" : "1px solid rgba(61,57,56,0.15)",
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
              className="absolute z-50 top-full left-0 mt-2 w-80 p-4 bg-white border border-stone-200 rounded-2xl shadow-xl text-sm text-stone-700 leading-relaxed"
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
      className={`p-4 rounded-2xl border ${colors[status]} my-4`}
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
        className={`p-4 rounded-2xl border mt-6 ${colors[status]}`}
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
      className={`p-4 rounded-2xl border mt-6 ${colors[status]}`}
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

export const friendlySpring = {
  type: "spring" as const,
  stiffness: 150,
  damping: 15,
};

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

export const bounceIn = {
  hidden: { opacity: 0, scale: 0.9, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { ...friendlySpring, stiffness: 200 }
  },
};

// =====================================
// DECORATIVE SVG COMPONENTS
// =====================================

// Squiggly underline decoration
export function SquigglyUnderline({ color = "#A28F7A", width = 100 }: { color?: string; width?: number }) {
  return (
    <svg
      width={width}
      height="8"
      viewBox="0 0 100 8"
      fill="none"
      className="absolute -bottom-2 left-0"
      preserveAspectRatio="none"
    >
      <path
        d="M0 4C10 4 10 1 20 1C30 1 30 7 40 7C50 7 50 1 60 1C70 1 70 7 80 7C90 7 90 4 100 4"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

// Hand-drawn arrow
export function HandDrawnArrow({ color = "#A28F7A", className = "" }: { color?: string; className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M5 12C7 12 17 12 19 12M19 12C17 10 15 8 14 7M19 12C17 14 15 16 14 17"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Sparkle decoration
export function Sparkle({ color = "#E9DCCB", size = 24 }: { color?: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
  );
}

// Blob shape for image masks
export function BlobMask({ id = "blob" }: { id?: string }) {
  return (
    <svg width="0" height="0" className="absolute">
      <defs>
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d="M0.5,0 C0.776,0,1,0.224,1,0.5 C1,0.776,0.776,1,0.5,1 C0.224,1,0,0.776,0,0.5 C0,0.224,0.224,0,0.5,0" />
        </clipPath>
      </defs>
    </svg>
  );
}

// =====================================
// WAVY DIVIDERS
// =====================================

export function WavyDivider({
  fillTop = "#FDF8F3",
  fillBottom = "#FFFFFF",
  flip = false,
  className = ""
}: {
  fillTop?: string;
  fillBottom?: string;
  flip?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative w-full h-16 md:h-24 -my-px ${flip ? "rotate-180" : ""} ${className}`}>
      <svg
        viewBox="0 0 1440 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H1440V60C1440 60 1320 100 1080 100C840 100 720 40 480 40C240 40 120 100 0 100V0Z"
          fill={fillTop}
        />
        <path
          d="M0 120H1440V60C1440 60 1320 100 1080 100C840 100 720 40 480 40C240 40 120 100 0 100V120Z"
          fill={fillBottom}
        />
      </svg>
    </div>
  );
}

export function WavyDividerAlt({
  fillTop = "#FFFFFF",
  fillBottom = "#FDF8F3",
  className = ""
}: {
  fillTop?: string;
  fillBottom?: string;
  className?: string;
}) {
  return (
    <div className={`relative w-full h-20 md:h-32 -my-px ${className}`}>
      <svg
        viewBox="0 0 1440 160"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H1440V80C1440 80 1200 120 960 80C720 40 480 120 240 80C120 60 0 80 0 80V0Z"
          fill={fillTop}
        />
        <path
          d="M0 160H1440V80C1440 80 1200 120 960 80C720 40 480 120 240 80C120 60 0 80 0 80V160Z"
          fill={fillBottom}
        />
      </svg>
    </div>
  );
}

export function BlobDivider({
  fillTop = "#FDF8F3",
  fillBottom = "#FFFFFF",
  accentColor = "#A28F7A",
  className = ""
}: {
  fillTop?: string;
  fillBottom?: string;
  accentColor?: string;
  className?: string;
}) {
  return (
    <div className={`relative w-full h-24 md:h-40 -my-px overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1440 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        {/* Background fill */}
        <rect width="1440" height="100" fill={fillTop} />
        <rect y="100" width="1440" height="100" fill={fillBottom} />
        {/* Organic blob shape */}
        <path
          d="M0 100C200 60 400 140 600 100C800 60 1000 140 1200 100C1320 80 1440 100 1440 100V100H0V100Z"
          fill={fillBottom}
        />
        <path
          d="M0 100C200 140 400 60 600 100C800 140 1000 60 1200 100C1320 120 1440 100 1440 100V100H0V100Z"
          fill={fillTop}
        />
        {/* Decorative circle */}
        <circle cx="720" cy="100" r="8" fill={accentColor} opacity="0.3" />
      </svg>
    </div>
  );
}

// =====================================
// ANIMATED COMPONENTS
// =====================================

export function AnimatedStat({
  value,
  prefix = "",
  suffix = "",
  label,
  isPlaceholder = false,
  accentColor = "#A28F7A",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  isPlaceholder?: boolean;
  accentColor?: string;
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
    <motion.div
      ref={ref}
      className={`text-center ${isPlaceholder ? "relative" : ""}`}
      whileHover={!isPlaceholder ? { scale: 1.05, transition: { duration: 0.2 } } : undefined}
    >
      {isPlaceholder ? (
        <div className="p-4">
          <div className="text-4xl md:text-5xl font-bold mb-2 text-stone-300">
            <span className="opacity-40">—</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-400" />
            <span className="text-sm text-rose-500 font-medium">{label}</span>
          </div>
        </div>
      ) : (
        <div className="relative p-4 group">
          {/* Decorative background on hover */}
          <div
            className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ backgroundColor: `${accentColor}08` }}
          />
          <div className="relative">
            <div
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-2 tabular-nums"
              style={{ color: accentColor }}
            >
              <NumberFlow value={displayValue} prefix={prefix} suffix={suffix} />
            </div>
            <div className="text-sm text-stone-600 font-medium">
              {label}
            </div>
          </div>
        </div>
      )}
    </motion.div>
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

// =====================================
// ICON COMPONENTS
// =====================================

export function getIconByKeyword(keyword: string, color: string = "#A28F7A") {
  const iconProps = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: color, strokeWidth: 1.5 };

  switch (keyword) {
    case "clock":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case "users":
      return (
        <svg {...iconProps}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "refresh":
      return (
        <svg {...iconProps}>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "target":
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "chart":
      return (
        <svg {...iconProps}>
          <path d="M18 20V10M12 20V4M6 20v-6" />
        </svg>
      );
    case "shield":
      return (
        <svg {...iconProps}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    default:
      return (
        <svg {...iconProps}>
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}

// =====================================
// FRIENDLY CARD COMPONENT
// =====================================

export function FriendlyCard({
  children,
  className = "",
  hover = true,
  accentBorder = false,
  accentColor = "#A28F7A",
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  accentBorder?: boolean;
  accentColor?: string;
}) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={`bg-white rounded-3xl shadow-lg shadow-stone-200/50 ${
        accentBorder ? "border-l-4" : "border border-stone-100"
      } ${className}`}
      style={accentBorder ? { borderLeftColor: accentColor } : undefined}
    >
      {children}
    </motion.div>
  );
}
