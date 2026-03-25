"use client";

import { createContext, useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView, useScroll, useTransform } from "framer-motion";
import type { ContentStatus, SectionMeta } from "@/lib/consultant-template/types";

// =====================================
// PREVIEW MODE CONTEXT
// =====================================

export const PreviewContext = createContext({ showNotes: false });

export function usePreviewMode() {
  return useContext(PreviewContext);
}

// =====================================
// APPLE SPRING CONFIGS
// =====================================

export const appleSpring = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};

export const appleSlow = {
  duration: 0.8,
  ease: [0.25, 0.1, 0.25, 1] as const,
};

export const appleStagger = {
  staggerChildren: 0.08,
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
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={appleSlow}
      className="fixed bottom-6 right-6 z-[100]"
    >
      <button
        onClick={() => setShowNotes(!showNotes)}
        className="flex items-center gap-2.5 px-5 py-3 rounded-full text-[14px] font-medium shadow-2xl backdrop-blur-xl transition-all duration-300 cursor-pointer"
        style={{
          backgroundColor: showNotes ? CALDERA_BLUE : "rgba(255,255,255,0.9)",
          color: showNotes ? "white" : "#1d1d1f",
          border: showNotes ? "none" : "1px solid rgba(0,0,0,0.1)",
        }}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          {showNotes ? (
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
          ) : (
            <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24 M1 1l22 22" />
          )}
        </svg>
        {showNotes ? "Notes On" : "Notes Off"}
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
        ready: "text-blue-400 bg-blue-500/20 border-blue-500/30",
        inferred: "text-sky-400 bg-sky-500/20 border-sky-500/30",
        placeholder: "text-amber-400 bg-amber-500/20 border-amber-500/30",
      }
    : {
        ready: "text-blue-600 bg-blue-50 border-blue-200",
        inferred: "text-sky-600 bg-sky-50 border-sky-200",
        placeholder: "text-amber-600 bg-amber-50 border-amber-200",
      };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`inline-flex items-center gap-2 text-[12px] font-semibold tracking-wide px-4 py-2 rounded-full border ${colors[status]}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${
        status === "ready" ? "bg-blue-500" : status === "inferred" ? "bg-sky-500" : "bg-amber-500"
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
        ready: "bg-blue-500/10 border-blue-500/30 text-blue-300",
        inferred: "bg-sky-500/10 border-sky-500/30 text-sky-300",
        placeholder: "bg-amber-500/10 border-amber-500/30 text-amber-300",
      }
    : {
        ready: "bg-blue-50 border-blue-200 text-blue-700",
        inferred: "bg-sky-50 border-sky-200 text-sky-700",
        placeholder: "bg-amber-50 border-amber-200 text-amber-700",
      };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-5 rounded-2xl border mt-8 ${colors[status]}`}
    >
      <div className="flex items-start gap-3">
        <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
          status === "ready" ? "bg-blue-500" : status === "inferred" ? "bg-sky-500" : "bg-amber-500"
        }`} />
        <div>
          <div className="font-semibold text-[15px] mb-1">{title}</div>
          <div className="text-[14px] leading-relaxed opacity-90">{children}</div>
        </div>
      </div>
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
        ready: "bg-blue-500/10 border-blue-500/30 text-blue-300",
        inferred: "bg-sky-500/10 border-sky-500/30 text-sky-300",
        placeholder: "bg-amber-500/10 border-amber-500/30 text-amber-300",
      }
    : {
        ready: "bg-blue-50 border-blue-200 text-blue-700",
        inferred: "bg-sky-50 border-sky-200 text-sky-700",
        placeholder: "bg-amber-50 border-amber-200 text-amber-700",
      };

  // Simple string format
  if (typeof meta === "string") {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`p-5 rounded-2xl border mt-6 ${colors[status]}`}
      >
        <div className="flex items-start gap-3">
          <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
            status === "ready" ? "bg-blue-500" : status === "inferred" ? "bg-sky-500" : "bg-amber-500"
          }`} />
          <div className="text-[14px] leading-relaxed opacity-90">{meta}</div>
        </div>
      </motion.div>
    );
  }

  // Full format with rationale, alternatives, ask
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`p-5 rounded-2xl border mt-6 ${colors[status]}`}
    >
      <div className="flex items-start gap-3">
        <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
          status === "ready" ? "bg-blue-500" : status === "inferred" ? "bg-sky-500" : "bg-amber-500"
        }`} />
        <div className="space-y-3">
          <div>
            <div className="font-semibold text-[13px] uppercase tracking-wide opacity-60 mb-1">Rationale</div>
            <div className="text-[14px] leading-relaxed">{meta.rationale}</div>
          </div>
          {meta.alternatives && meta.alternatives.length > 0 && (
            <div>
              <div className="font-semibold text-[13px] uppercase tracking-wide opacity-60 mb-1">Alternatives</div>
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
            <div className="font-semibold text-[13px] uppercase tracking-wide opacity-60 mb-1">Question for you</div>
            <div className="text-[14px] leading-relaxed font-medium">{meta.ask}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// =====================================
// ANIMATED STAT - Apple Style
// =====================================

export function AnimatedStat({
  value,
  prefix = "",
  suffix = "",
  label,
  isPlaceholder = false,
  dark = false,
  compact = false,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  isPlaceholder?: boolean;
  dark?: boolean;
  compact?: boolean;
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-20%" });
  const { showNotes } = usePreviewMode();

  useEffect(() => {
    if (isPlaceholder) return;
    if (isInView) {
      const duration = 1500;
      const start = Date.now();
      const animate = () => {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        // Apple-style easing
        const eased = 1 - Math.pow(1 - progress, 4);
        setDisplayValue(Math.round(value * eased));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }
  }, [isInView, value, isPlaceholder]);

  if (isPlaceholder && !showNotes) return null;

  const valueSize = compact ? "text-[32px] sm:text-[40px]" : "text-[56px]";
  const labelSize = compact ? "text-[12px]" : "text-[14px]";

  return (
    <div ref={ref} className={compact ? "text-left" : "text-center"}>
      {isPlaceholder ? (
        <>
          <div className={`${valueSize} font-bold tracking-tight leading-none mb-1 ${
            dark ? "text-white/30" : "text-black/20"
          }`}>
            --
          </div>
          <div className={`${labelSize} text-amber-500 font-medium`}>{label}</div>
        </>
      ) : (
        <>
          <div className={`${valueSize} font-bold tracking-[-0.03em] leading-none mb-1 ${
            dark ? "text-white" : "text-[#1d1d1f]"
          }`}>
            {prefix}{displayValue}{suffix}
          </div>
          <div className={`${labelSize} font-medium ${dark ? "text-white/50" : "text-[#86868b]"}`}>
            {label}
          </div>
        </>
      )}
    </div>
  );
}

// =====================================
// SCROLL REVEAL
// =====================================

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ ...appleSlow, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// =====================================
// PARALLAX IMAGE
// =====================================

export function ParallaxImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y }}
        className="w-full h-[120%] object-cover"
      />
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

      return () => lenis.destroy();
    });
  }, []);

  return <>{children}</>;
}

// =====================================
// ICONS
// =====================================

export function getIconByKeyword(keyword: string) {
  const iconClass = "w-8 h-8";
  
  switch (keyword) {
    case "clock":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </svg>
      );
    case "users":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "refresh":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M21 12a9 9 0 1 1-9-9 9 9 0 0 1 9 9z" />
          <path d="M21 12a9 9 0 0 1-9 9" />
        </svg>
      );
    case "target":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="6" />
          <circle cx="12" cy="12" r="2" />
        </svg>
      );
    case "chart":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M18 20V10M12 20V4M6 20v-6" />
        </svg>
      );
    case "shield":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    case "eye":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "cpu":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="4" y="4" width="16" height="16" rx="2" />
          <rect x="9" y="9" width="6" height="6" />
          <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
        </svg>
      );
    default:
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="10" />
        </svg>
      );
  }
}
