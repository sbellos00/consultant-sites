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
            className="fixed inset-0 z-200 bg-[#FDF8F3] flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Decorative floating shapes */}
            <motion.div
              className="absolute top-1/4 left-1/4 w-16 h-16 rounded-full opacity-20"
              style={{ backgroundColor: CALDERA_BLUE }}
              animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-1/3 right-1/4 w-12 h-12 rounded-full opacity-15"
              style={{ backgroundColor: CALDERA_BLUE }}
              animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute top-1/3 right-1/3 w-8 h-8 rounded-full opacity-25"
              style={{ backgroundColor: CALDERA_BLUE }}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative z-10 text-center">
              <div className="overflow-hidden mb-8">
                <motion.div className="flex justify-center gap-1 sm:gap-2">
                  {letters.map((letter, i) => (
                    <motion.span
                      key={i}
                      className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-stone-800 inline-block"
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
                className="text-[15px] sm:text-[17px] text-stone-500 tracking-wide font-medium"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: phase === "exit" ? 0 : phase === "hold" ? 1 : 0, y: phase === "exit" ? -20 : phase === "hold" ? 0 : 20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                Welcome, {firstName}
              </motion.p>

              <motion.div
                className="absolute -bottom-16 left-1/2 -translate-x-1/2 w-48 h-2 bg-stone-200 overflow-hidden rounded-full"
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
          <motion.div className="fixed inset-0 z-150 flex items-center justify-center p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="absolute inset-0 bg-[#FDF8F3]/90 backdrop-blur-sm" onClick={handleDismissPopover} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />

            <motion.div
              className="fixed bottom-6 right-6 z-160"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ backgroundColor: `${CALDERA_BLUE}10` }}
                animate={{ scale: [1, 1.5, 1.5], opacity: [0.4, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
              />

              <motion.div
                className="relative flex items-center gap-2 px-4 py-2.5 rounded-full text-[14px] font-medium text-white shadow-lg"
                style={{ backgroundColor: CALDERA_BLUE }}
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
                <span>Notes On</span>
              </motion.div>
            </motion.div>

            <motion.div
              className="relative bg-white rounded-3xl border border-stone-200 p-8 sm:p-10 max-w-[420px] w-full shadow-2xl"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              <div className="text-center mb-6">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-[#FDF8F3] border border-stone-200"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: CALDERA_BLUE }} />
                  <span className="text-[12px] font-semibold tracking-wide uppercase text-stone-700">
                    Preview Mode
                  </span>
                </motion.div>

                <motion.h3 className="text-3xl font-bold text-stone-800 tracking-tight mb-3" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                  Welcome, {firstName}
                </motion.h3>

                <motion.p className="text-[15px] text-stone-500 leading-relaxed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
                  This is your website prototype. Colored notes show content status — toggle them with the button below.
                </motion.p>
              </div>

              <motion.div className="flex justify-center gap-4 mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                <span className="inline-flex items-center gap-2 text-[13px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-800" />
                  <span className="text-stone-500">Ready</span>
                </span>
                <span className="inline-flex items-center gap-2 text-[13px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-400" />
                  <span className="text-stone-500">Inferred</span>
                </span>
                <span className="inline-flex items-center gap-2 text-[13px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-stone-200" />
                  <span className="text-stone-500">Needs Input</span>
                </span>
              </motion.div>

              <motion.button
                onClick={handleDismissPopover}
                className="w-full py-4 px-6 text-white text-[15px] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer rounded-full shadow-lg"
                style={{ backgroundColor: CALDERA_BLUE }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Your Preview
              </motion.button>

              <motion.p className="text-center text-stone-400 text-[12px] mt-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
                Press Escape to dismiss
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
