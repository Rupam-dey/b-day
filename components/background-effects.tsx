'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const hearts = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  left: `${(index * 7 + 3) % 100}%`,
  top: `${(index * 13 + 4) % 100}%`,
  size: 14 + (index % 4) * 6,
  delay: index * 0.12,
}));

const orbs = Array.from({ length: 8 }, (_, index) => ({
  id: index,
  left: `${(index * 13 + 4) % 100}%`,
  top: `${(index * 17 + 6) % 100}%`,
  size: 80 + index * 18,
  delay: index * 0.11,
}));

export function BackgroundEffects() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full bg-white/30 blur-3xl"
          style={{ left: orb.left, top: orb.top, width: orb.size, height: orb.size }}
          animate={{ y: [0, -20, 0], x: [0, 12, 0], opacity: [0.25, 0.5, 0.25] }}
          transition={{ duration: 7 + orb.id, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut', delay: orb.delay }}
        />
      ))}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute flex items-center justify-center text-pink-200/70"
          style={{ left: heart.left, top: heart.top, fontSize: heart.size }}
          animate={{ y: [0, -16, 0], rotate: [0, 8, -8, 0], opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 4 + (heart.id % 4), repeat: Number.POSITIVE_INFINITY, delay: heart.delay, ease: 'easeInOut' }}
        >
          ❤
        </motion.div>
      ))}
      <div className="absolute inset-x-0 top-10 flex justify-center">
        <motion.div animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.05, 1] }} transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }} className="rounded-full border border-white/40 bg-white/10 p-3 shadow-[0_15px_60px_rgba(255,255,255,0.15)] backdrop-blur-xl">
          <Sparkles className="h-6 w-6 text-pink-100" />
        </motion.div>
      </div>
    </div>
  );
}
