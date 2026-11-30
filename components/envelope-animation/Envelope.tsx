'use client';

import { motion, Variants } from 'framer-motion';
import { Heart } from 'lucide-react';

type EnvelopeProps = {
  isOpen: boolean;
  isHovered: boolean;
  onToggle: () => void;
};

const flapVariants: Variants = {
  closed: {
    rotateX: 0,
    transformOrigin: 'bottom center',
    zIndex: 1,
  },
  open: {
    rotateX: 180,
    transformOrigin: 'bottom center',
    zIndex: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const bodyVariants: Variants = {
  closed: {
    scale: 1,
    y: 0,
    boxShadow: '0 24px 60px rgba(244, 114, 182, 0.18)',
  },
  open: {
    scale: 1.03,
    y: -8,
    boxShadow: '0 32px 90px rgba(244, 114, 182, 0.25)',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Envelope({ isOpen, isHovered, onToggle }: EnvelopeProps) {
  return (
    <motion.button
      type="button"
      onClick={onToggle}
      initial={false}
      animate={isHovered ? 'hover' : 'rest'}
      whileTap={{ scale: 0.97 }}
      className="relative h-[280px] w-full max-w-[340px] cursor-pointer rounded-[2rem] border border-white/70 bg-transparent p-0 text-left outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
      aria-label="Open the love letter"
      style={{ perspective: 1400 }}
    >
      <motion.div
        variants={bodyVariants}
        animate={isOpen ? 'open' : 'closed'}
        className="absolute inset-0 overflow-hidden rounded-[2rem] border border-white/70 bg-gradient-to-br from-white/90 via-rose-50/90 to-pink-100/90 shadow-[0_24px_70px_rgba(244,114,182,0.18)]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.95),_transparent_60%)]" />
        <div className="absolute left-7 top-7 h-16 w-16 rounded-full bg-pink-300/30 blur-2xl" />
        <div className="absolute bottom-6 right-8 h-20 w-20 rounded-full bg-rose-300/35 blur-2xl" />
      </motion.div>

      <motion.div
        variants={flapVariants}
        animate={isOpen ? 'open' : 'closed'}
        className="absolute inset-x-0 top-0 h-[50%] rounded-t-[2rem] border-x border-t border-white/70 bg-gradient-to-br from-white/85 via-rose-50/80 to-pink-100/85"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-white/70" />
      </motion.div>

      <div className="absolute inset-x-0 top-0 flex h-full items-center justify-center">
        <motion.div
          initial={false}
          animate={isOpen ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="relative z-20 flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/80 shadow-[0_12px_35px_rgba(244,114,182,0.24)]"
        >
          <Heart className="h-8 w-8 fill-rose-500 text-rose-500" />
        </motion.div>
      </div>

      <motion.div
        animate={isHovered && !isOpen ? { y: [0, -6, 0], scale: [1, 1.01, 1] } : { y: 0, scale: 1 }}
        transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        className="absolute bottom-6 left-1/2 z-10 h-4 w-[70%] -translate-x-1/2 rounded-full bg-pink-300/30 blur-xl"
      />
    </motion.button>
  );
}
