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
    const enterDuration = 1500;
    const holdDuration = 1000;
    const exitDuration = 800;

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
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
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
            className="fixed inset-0 z-200 bg-[#faf7f2] flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Background decoration */}
            <motion.div
              className="absolute w-[500px] h-[500px] rounded-full opacity-20"
              style={{ backgroundColor: CALDERA_BLUE, filter: "blur(100px)" }}
              animate={{ scale: phase === "exit" ? 1.5 : 1, opacity: phase === "exit" ? 0 : 0.2 }}
              transition={{ duration: 0.8 }}
            />

            <div className="relative z-10 text-center">
              {/* Brand mark - replaced with CALDERA letters */}
              <div className="overflow-hidden mb-8">
                <motion.div className="flex justify-center gap-1 sm:gap-2">
                  {letters.map((letter, i) => (
                    <motion.span
                      key={i}
                      className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-serif text-stone-800 inline-block"
                      initial={{ y: 100, opacity: 0, rotateX: -90 }}
                      animate={{ y: phase === "exit" ? -100 : 0, opacity: phase === "exit" ? 0 : 1, rotateX: 0 }}
                      transition={{ delay: phase === "exit" ? (letters.length - i - 1) * 0.04 : i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Name */}
              <motion.p
                className="text-[16px] sm:text-[18px] text-stone-500 tracking-wide font-serif"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: phase === "exit" ? -30 : phase === "hold" ? 0 : 30, opacity: phase === "exit" ? 0 : phase === "hold" ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                Welcome, {firstName}
              </motion.p>

              {/* Progress bar */}
              <motion.div
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-48 h-[2px] bg-stone-200 overflow-hidden rounded-full"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "exit" ? 0 : 1 }}
                transition={{ delay: 0.5 }}
              >
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: CALDERA_BLUE }}
                  initial={{ width: "0%" }}
                  animate={{ width: phase === "exit" ? "100%" : phase === "hold" ? "70%" : "30%" }}
                  transition={{ duration: phase === "enter" ? 1.8 : 1, ease: "easeOut" }}
                />
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showPopover && (
          <motion.div
            className="fixed inset-0 z-150 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-stone-900/40 backdrop-blur-sm"
              onClick={handleDismissPopover}
            />

            <motion.div
              className="relative bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="text-center mb-8">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                  style={{ backgroundColor: `${CALDERA_BLUE}15`, color: CALDERA_BLUE }}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: CALDERA_BLUE }} />
                  <span className="text-sm font-semibold tracking-wide uppercase">Preview Mode</span>
                </motion.div>

                <motion.h3
                  className="text-2xl sm:text-3xl font-serif text-stone-800 mb-3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Welcome, {firstName}
                </motion.h3>

                <motion.p
                  className="text-stone-500 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  This is your website preview. Look for colored notes throughout that show what's ready and what needs your input.
                </motion.p>
              </div>

              <motion.div
                className="flex flex-wrap gap-4 justify-center mb-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-stone-600">Ready</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                  <span className="text-stone-600">Inferred</span>
                </span>
                <span className="inline-flex items-center gap-2 text-sm">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="text-stone-600">Needs Input</span>
                </span>
              </motion.div>

              <motion.button
                onClick={handleDismissPopover}
                className="w-full py-4 px-6 text-white font-medium rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer hover:shadow-lg"
                style={{ backgroundColor: CALDERA_BLUE }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Your Preview
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>

              <motion.p
                className="text-center text-stone-400 text-sm mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                Press Escape or click outside to dismiss
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

