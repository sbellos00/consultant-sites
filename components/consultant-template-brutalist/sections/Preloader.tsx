"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  consultantName: string;
  onComplete: () => void;
}

export function Preloader({ consultantName, onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit" | "done">("enter");
  const [showPopover, setShowPopover] = useState(false);

  useEffect(() => {
    const enterDuration = 1600;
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
            className="fixed inset-0 z-200 bg-white flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Grid background */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="h-full grid grid-cols-6 lg:grid-cols-12">
                {Array(12).fill(0).map((_, i) => (
                  <div key={i} className={`border-l border-black/5 ${i === 11 ? "border-r" : ""} ${i > 5 ? "hidden lg:block" : ""}`} />
                ))}
              </div>
            </div>

            <div className="relative z-10 text-center">
              {/* Brand name - Stacked letters */}
              <div className="overflow-hidden mb-8">
                <motion.div className="flex justify-center">
                  {letters.map((letter, i) => (
                    <motion.span
                      key={i}
                      className="text-[80px] sm:text-[120px] md:text-[160px] lg:text-[200px] font-bold text-black inline-block leading-none tracking-[-0.05em]"
                      initial={{ y: 200, opacity: 0 }}
                      animate={{ 
                        y: phase === "exit" ? -200 : 0, 
                        opacity: phase === "exit" ? 0 : 1 
                      }}
                      transition={{ 
                        delay: phase === "exit" ? (letters.length - i - 1) * 0.03 : i * 0.06, 
                        duration: 0.6, 
                        ease: [0.22, 1, 0.36, 1] 
                      }}
                    >
                      {letter}
                    </motion.span>
                  ))}
                </motion.div>
              </div>

              {/* Subtext */}
              <motion.p
                className="font-mono text-[12px] sm:text-[14px] uppercase tracking-[0.3em] text-black/50"
                initial={{ opacity: 0, y: 20 }}
                animate={{ 
                  opacity: phase === "exit" ? 0 : phase === "hold" ? 1 : 0, 
                  y: phase === "exit" ? -20 : phase === "hold" ? 0 : 20 
                }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                Welcome, {firstName}
              </motion.p>

              {/* Progress bar */}
              <motion.div
                className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-48 h-0.5 bg-black/10 overflow-hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "exit" ? 0 : 1 }}
                transition={{ delay: 0.4 }}
              >
                <motion.div
                  className="h-full bg-black"
                  initial={{ width: "0%" }}
                  animate={{ width: phase === "exit" ? "100%" : phase === "hold" ? "70%" : "30%" }}
                  transition={{ duration: phase === "enter" ? 1.6 : 0.8, ease: "easeOut" }}
                />
              </motion.div>
            </div>

            {/* Corner markers */}
            <div className="absolute top-8 left-8 font-mono text-[10px] uppercase tracking-wider text-black/30">
              [LOADING]
            </div>
            <div className="absolute bottom-8 right-8 font-mono text-[10px] uppercase tracking-wider text-black/30">
              [2024]
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Popover */}
      <AnimatePresence>
        {showPopover && (
          <motion.div 
            className="fixed inset-0 z-150 flex items-center justify-center p-4" 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
          >
            <motion.div 
              className="absolute inset-0 bg-black/60" 
              onClick={handleDismissPopover} 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
            />

            {/* Notes toggle indicator */}
            <motion.div
              className="fixed bottom-6 right-6 z-160"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <motion.div
                className="relative flex items-center gap-2 px-4 py-2.5 text-[13px] font-mono uppercase tracking-wider text-white bg-black border-2 border-white"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z" />
                </svg>
                <span>Notes</span>
              </motion.div>

              <motion.div
                className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-white px-3 py-1.5 bg-black whitespace-nowrap mb-2">
                  Toggle notes
                </span>
                <motion.svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  className="text-white"
                  animate={{ y: [0, 4, 0] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                >
                  <path d="M12 5v14M5 12l7 7 7-7" />
                </motion.svg>
              </motion.div>
            </motion.div>

            {/* Modal */}
            <motion.div
              className="relative bg-white border-2 border-black p-8 sm:p-10 max-w-[420px] w-full"
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              {/* Corner accent */}
              <div className="absolute top-0 left-0 w-6 h-6 border-l-4 border-t-4 border-black -translate-x-0.5 -translate-y-0.5" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-r-4 border-b-4 border-black translate-x-0.5 translate-y-0.5" />

              <div className="text-center mb-6">
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 border-2 border-black mb-6"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <span className="w-2 h-2 bg-black animate-pulse" />
                  <span className="font-mono text-[11px] uppercase tracking-wider text-black">
                    Preview Mode
                  </span>
                </motion.div>

                <motion.h3 
                  className="text-[28px] font-bold text-black tracking-tight mb-3" 
                  initial={{ opacity: 0, y: 10 }} 
                  animate={{ opacity: 1, y: 0 }} 
                  transition={{ delay: 0.3 }}
                >
                  Welcome, {firstName}
                </motion.h3>

                <motion.p 
                  className="text-[15px] text-black/60 leading-relaxed" 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  transition={{ delay: 0.4 }}
                >
                  This is your website prototype. Colored notes show content status — toggle them with the button below.
                </motion.p>
              </div>

              {/* Legend */}
              <motion.div 
                className="flex justify-center gap-6 mb-8" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 bg-emerald-500" />
                  <span className="text-black/50">Ready</span>
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 bg-cyan-500" />
                  <span className="text-black/50">Inferred</span>
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 bg-amber-500" />
                  <span className="text-black/50">Needs Input</span>
                </span>
              </motion.div>

              <motion.button
                onClick={handleDismissPopover}
                className="w-full py-4 px-6 text-white text-[13px] font-bold uppercase tracking-[0.15em] bg-black hover:bg-black/80 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Explore Your Preview
              </motion.button>

              <motion.p 
                className="text-center text-black/40 font-mono text-[10px] uppercase tracking-wider mt-4" 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                transition={{ delay: 0.8 }}
              >
                Press Escape to dismiss
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}


