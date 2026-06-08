import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const words = ["Diseñar", "Crear", "Inspirar"];

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  // Counter animation using requestAnimationFrame over 2700ms
  useEffect(() => {
    let startTimestamp: number | null = null;
    const duration = 2700;

    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const elapsed = timestamp - startTimestamp;
      const progress = Math.min(elapsed / duration, 1);
      const currentCount = Math.floor(progress * 100);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // When counter reaches 100, wait 400ms then call onComplete
        const timer = setTimeout(() => {
          onComplete();
        }, 400);
        return () => clearTimeout(timer);
      }
    };

    const animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [onComplete]);

  // Word cycling animation every 900ms
  useEffect(() => {
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] bg-bg flex flex-col justify-between p-8 md:p-12 lg:p-16 select-none"
    >
      {/* Top Left: Portfolio Label */}
      <div className="flex justify-start items-start">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs text-muted uppercase tracking-[0.3em]"
        >
          Portafolio
        </motion.div>
      </div>

      {/* Center: Cycling Words */}
      <div className="flex-1 flex items-center justify-center">
        <div className="h-24 flex items-center justify-center overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-6xl lg:text-7xl font-display italic text-text-primary/80"
            >
              {words[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Row: Counter & Progress Bar */}
      <div className="flex flex-col gap-6">
        <div className="flex justify-end items-end">
          <div className="text-6xl md:text-8xl lg:text-9xl font-display text-text-primary/90 leading-none tracking-tighter tabular-nums select-none">
            {String(count).padStart(3, "0")}
          </div>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-[3px] bg-stroke/30 rounded-full overflow-hidden relative">
          <motion.div
            className="absolute left-0 top-0 h-full accent-gradient"
            style={{
              width: `${count}%`,
              boxShadow: "0 0 12px rgba(137, 170, 204, 0.6)",
            }}
            transition={{ type: "tween", ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
};
