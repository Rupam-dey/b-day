'use client';

import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

type EnvelopeState = 'closed' | 'opening' | 'opened';

type HeartSealProps = {
  status: EnvelopeState;
  onOpen: () => void;
};

export function HeartSeal({ status, onOpen }: HeartSealProps) {
  return (
    <motion.button
      type="button"
      onClick={onOpen}
      whileTap={{ scale: 0.88, rotate: -8 }}
      animate={
        status === 'closed'
          ? { scale: [1, 1.06, 1], y: [0, -4, 0] }
          : { scale: 0.9, opacity: 0, y: -16 }
      }
      transition={{ duration: 0.95, repeat: status === 'closed' ? Number.POSITIVE_INFINITY : 0, ease: 'easeInOut' }}
      className="relative z-50 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/80 bg-linear-to-br from-white to-pink-50 shadow-[0_12px_32px_rgba(244,114,182,0.3)] backdrop-blur-md"
      aria-label="Open the envelope"
    >
      <Heart className="h-7 w-7 fill-rose-500 text-rose-500 transition-transform" />
      <span className="absolute inset-0 rounded-full bg-linear-to-br from-pink-200/40 to-rose-200/20 blur-lg" />
    </motion.button>
  );
}
