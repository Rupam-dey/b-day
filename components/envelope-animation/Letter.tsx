'use client';

import { motion } from 'framer-motion';

type LetterProps = {
  isVisible: boolean;
  children: React.ReactNode;
};

export function Letter({ isVisible, children }: LetterProps) {
  return (
    <motion.div
      initial={false}
      animate={
        isVisible
          ? { opacity: 1, y: 0, scale: 1, rotateZ: 0 }
          : { opacity: 0, y: 24, scale: 0.95, rotateZ: -1 }
      }
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-5 top-11 z-20 rounded-[1.5rem] border border-white/80 bg-white/90 p-5 text-left shadow-[0_20px_50px_rgba(244,114,182,0.18)] backdrop-blur-xl"
    >
      <div className="mx-auto max-w-[280px] text-sm leading-7 text-[#5b2440] sm:text-base">
        {children}
      </div>
    </motion.div>
  );
}
