'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

type EnvelopeState = 'closed' | 'opening' | 'opened';

type LetterProps = {
  status: EnvelopeState;
  children: React.ReactNode;
};

export function Letter({ status, children }: LetterProps) {
  return (
    <motion.div
      initial={false}
      animate={
        status === 'opened'
          ? { opacity: 1, y: 0, scale: 1, rotateZ: 0 }
          : { opacity: 0, y: 28, scale: 0.94, rotateZ: -1 }
      }
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-3 top-16 z-20 rounded-2xl border border-white/70 bg-linear-to-br from-white/95 to-rose-50/90 p-6 text-left shadow-[0_20px_60px_rgba(244,114,182,0.18)] backdrop-blur-lg"
    >
      <div className="absolute right-4 top-4 text-rose-300">
        <Sparkles className="h-4 w-4" />
      </div>
      <div className="relative z-10 text-sm leading-7 text-[#5b2440] sm:text-base">{children}</div>
    </motion.div>
  );
}
