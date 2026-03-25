"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Caldera blue - brand color for all preloaders
const CALDERA_BLUE = "#1400ff";

interface PreloaderProps {
  consultantName: string;
  onComplete: () => void;
}

export function Preloader({ consultantName, onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit" | "done">("enter");
  const [showPopover, setShowPopover] = useState(false);

  useEffect(() => {
    const enterDuration = 1800;
    const holdDuration = 1200;
    const exitDuration = 1000;

    const enterTimer = setTimeout(() => setPhase("hold"), enterDuration);
    const holdTimer = setTimeout(() => setPhase("exit"), enterDuration + holdDuration);
    const exitTimer = setTimeout(() => {
      setPhase("done");
      setShowPopover(true);
    }, enterDuration + holdDuration + exitDuration);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  useEffect(() => {
    if (showPopover) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
      document.body.style.top = `-${window.scrollY}px`;
    } else {
      const scrollY = document.body.style.top;
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || "0") * -1);
      }
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
      document.body.style.top = "";
    };
  }, [showPopover]);

  const handleDismissPopover = () => {
    setShowPopover(false);
    onComplete();
  };

  const letters = "CALDERA".split("");
  const firstName = consultantName.split(" ")[0];

  return (
    <>
      <AnimatePresence>
        {phase !== "done" && (
          <motion.div
            className="fixed inset-0 z-200 bg-[#0a0a0a] flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <motion.div
              className="absolute w-[600px] h-[600px] rounded-full blur-[120px]"
              style={{ backgroundColor: `${CALDERA_BLUE}33` }}
              animate={{ scale: phase === "exit" ? 2 : 1, opacity: phase === "exit" ? 0 : 0.6 }}
              transition={{ duration: 1, ease: "easeOut" }}
            />

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-px bg-linear-to-r from-transparent via-white/10 to-transparent"
                  style={{ width: `${60 + i * 20}%`, top: `${30 + i * 10}%` }}
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: phase === "exit" ? 0 : 1, opacity: phase === "exit" ? 0 : 0.3 }}
                  transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                />
              ))}
            </div>

            <div className="relative z-10 text-center">
              <div className="overflow-hidden mb-6">
                <motion.div className="flex justify-center gap-1 sm:gap-2">
                  {letters.map((letter, i) => (
                    <motion.span
                      key={i}
                      className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-white inline-block"
                      initial={{ y: 100, opacity: 0, rotateX: -90 }}
                      animate={{ y: phase === "exit" ? -100 : 0, opacity: phase === "exit" ? 0 : 1, rotateX: 0 }}
                      transition={{ delay: phase === "exit" ? (letters.length - i - 1) * 0.04 : i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              <motion.p
                className="text-sm sm:text-base text-white/50 tracking-[0.2em] uppercase font-light"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: phase === "exit" ? 0 : phase === "hold" ? 1 : 0, y: phase === "exit" ? -20 : phase === "hold" ? 0 : 20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                Welcome, {firstName}
              </motion.p>

              <motion.div
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-32 h-px bg-white/10 overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "exit" ? 0 : 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.div
                  className="h-full"
                  style={{ backgroundColor: CALDERA_BLUE }}
                  initial={{ width: "0%" }}
                  animate={{ width: phase === "exit" ? "100%" : phase === "hold" ? "70%" : "30%" }}
                  transition={{ duration: phase === "enter" ? 1.8 : 1, ease: "easeOut" }}
                />
              </motion.div>
            </div>

            <motion.div
              className="absolute top-8 left-8 w-12 h-12 border-l border-t border-white/10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: phase === "exit" ? 0 : 0.5, scale: 1 }}
              transition={{ delay: 0.3 }}
            />
            <motion.div
              className="absolute bottom-8 right-8 w-12 h-12 border-r border-b border-white/10"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: phase === "exit" ? 0 : 0.5, scale: 1 }}
              transition={{ delay: 0.3 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPopover && (
          <motion.div className="fixed inset-0 z-150 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={handleDismissPopover} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />

            <motion.div
              className="fixed bottom-4 right-4 sm:right-4 z-160"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: `${CALDERA_BLUE}4d` }}
                animate={{ scale: [1, 1.8, 1.8], opacity: [0.6, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: `${CALDERA_BLUE}33` }}
                animate={{ scale: [1, 2.2, 2.2], opacity: [0.4, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.3 }}
              />

              <motion.div
                className="relative flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium text-white shadow-lg"
                style={{ backgroundColor: CALDERA_BLUE, boxShadow: `0 10px 25px ${CALDERA_BLUE}4d` }}
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
                <span className="hidden sm:inline">Preview Notes On</span>
                <span className="sm:hidden">Notes On</span>
              </motion.div>

              <motion.div
                className="absolute -top-16 left-1/2 -translate-x-1/2 flex flex-col items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <span
                  className="text-sm text-white font-medium whitespace-nowrap mb-2 px-3 py-1.5 rounded-full border"
                  style={{ backgroundColor: `${CALDERA_BLUE}cc`, borderColor: CALDERA_BLUE }}
                >
                  Toggle notes here
                </span>
                <motion.svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  style={{ color: CALDERA_BLUE }}
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </motion.svg>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative bg-neutral-900 border border-white/10 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="text-center mb-6">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 border"
                  style={{ backgroundColor: `${CALDERA_BLUE}33`, borderColor: `${CALDERA_BLUE}66` }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: CALDERA_BLUE }} />
                  <span className="text-sm font-semibold tracking-wide uppercase" style={{ color: `${CALDERA_BLUE}cc` }}>
                    Your Website Preview
                  </span>
                </motion.div>

                <motion.h3 className="text-2xl sm:text-3xl font-serif text-white mb-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  Welcome, {firstName}
                </motion.h3>

                <motion.p className="text-neutral-400 text-sm sm:text-base leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                  This is a working prototype of your consultant website. We've built it based on your profile - take a look around and let us know what you think.
                </motion.p>
              </div>

              <motion.div className="flex items-center justify-center gap-2 mb-4 text-neutral-400 text-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
                <span>For the best experience, we recommend viewing on desktop</span>
              </motion.div>

              <motion.div
                className="bg-white/5 rounded-xl p-5 mb-6 border"
                style={{ borderColor: `${CALDERA_BLUE}4d` }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="shrink-0 w-11 h-11 rounded-full flex items-center justify-center border"
                    style={{ backgroundColor: `${CALDERA_BLUE}33`, borderColor: `${CALDERA_BLUE}66` }}
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ color: `${CALDERA_BLUE}cc` }}>
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1.5 text-base">Preview Notes</h4>
                    <p className="text-neutral-300 text-sm leading-relaxed">
                      You'll see colored annotations throughout the page. These show you what content is ready, what we've inferred, and where we need your input.
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div className="flex flex-wrap gap-4 justify-center mb-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
                  <span className="text-neutral-300">Ready</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-sky-400" />
                  <span className="text-neutral-300">Inferred</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="text-neutral-300">Needs Your Input</span>
                </span>
              </motion.div>

              <motion.button
                onClick={handleDismissPopover}
                className="w-full py-3 px-6 text-white font-medium rounded-full transition-colors flex items-center justify-center gap-2 cursor-pointer"
                style={{ backgroundColor: CALDERA_BLUE }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Your Preview
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>

              <motion.p className="text-center text-neutral-400 text-sm mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                Press Escape or click outside to dismiss
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

