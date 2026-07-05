import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 600); // Allow exit animations to finish
          }, 300);
          return 100;
        }
        // Random organic increment values for premium feel
        const step = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + step, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          id="loader-screen"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
          exit={{ opacity: 0, y: -50, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
        >
          {/* Subtle noise background overlay */}
          <div className="absolute inset-0 noise-bg pointer-events-none opacity-30" />

          {/* Glowing Ambient Light in Center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-[#FF7A1A]/10 blur-3xl pointer-events-none" />

          <div className="relative z-10 w-full max-w-md px-6 text-center">
            {/* Logo Mark Animation */}
            <motion.div
              className="flex justify-center mb-8"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="relative w-16 h-16 rounded-full border-2 border-[#262626] flex items-center justify-center overflow-hidden bg-[#0D0D0D]">
                <div className="absolute w-8 h-8 rounded-full bg-gradient-to-tr from-[#FF7A1A] to-[#D4A017] opacity-20 blur-sm" />
                <motion.div 
                  className="text-2xl font-display font-bold text-white relative z-10"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, ease: "linear", repeat: Infinity }}
                >
                  ✦
                </motion.div>
              </div>
            </motion.div>

            {/* Typography Name Reveal */}
            <div className="overflow-hidden mb-2">
              <motion.h1
                id="loader-title"
                className="font-display text-4xl font-bold tracking-widest text-white uppercase"
                initial={{ y: 50 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.215, 0.61, 0.355, 1] }}
              >
                VISHU GFX
              </motion.h1>
            </div>

            <div className="overflow-hidden mb-12">
              <motion.p
                id="loader-subtitle"
                className="font-mono text-xs tracking-widest text-[#B8B8B8] uppercase"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.5 }}
              >
                CREATIVE PORTFOLIO 2026
              </motion.p>
            </div>

            {/* Premium Loader Progress Line */}
            <div className="w-full h-[2px] bg-[#262626] rounded-full overflow-hidden relative">
              <motion.div
                id="loader-progress-bar"
                className="h-full bg-gradient-to-r from-[#FF7A1A] to-[#D4A017]"
                style={{ width: `${progress}%` }}
                layoutId="progressBar"
              />
              {/* Highlight Glow Moving along with progress */}
              <div 
                className="absolute top-0 bottom-0 w-8 bg-white/20 blur-sm"
                style={{ left: `calc(${progress}% - 32px)`, transition: 'left 0.1s ease-out' }}
              />
            </div>

            {/* Progress Count */}
            <div className="mt-4 flex justify-between items-center font-mono text-xs text-[#B8B8B8]">
              <span className="tracking-widest uppercase">INITIALIZING ENGINE</span>
              <motion.span id="loader-percentage" className="font-bold text-[#FF7A1A]">
                {progress}%
              </motion.span>
            </div>
          </div>

          {/* Minimalist Grid Overlay for the tech feeling */}
          <div className="absolute inset-0 grid grid-cols-12 gap-0 opacity-10 pointer-events-none">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="border-r border-[#262626] h-full" />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
