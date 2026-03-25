"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface PreloaderProps {
  consultantName: string;
  onComplete: () => void;
}

export function Preloader({ consultantName, onComplete }: PreloaderProps) {
  const [phase, setPhase] = useState<"enter" | "hold" | "exit">("enter");
  const firstName = consultantName.split(" ")[0];

  useEffect(() => {
    const enterTimer = setTimeout(() => setPhase("hold"), 600);
    const holdTimer = setTimeout(() => setPhase("exit"), 1800);
    const exitTimer = setTimeout(() => onComplete(), 2400);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(holdTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" ? null : null}
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        animate={phase === "exit" ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[200] bg-neutral-950 flex items-center justify-center"
      >
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-sm tracking-[0.3em] uppercase text-neutral-500 mb-4"
          >
            CALDERA
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: phase === "hold" ? 1 : 0 }}
            transition={{ duration: 0.4 }}
            className="text-white text-lg font-light"
          >
            Welcome, {firstName}
          </motion.div>
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-neutral-800">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            className="h-full bg-white"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
