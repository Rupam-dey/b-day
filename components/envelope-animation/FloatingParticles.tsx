'use client';

import { motion } from 'framer-motion';

const hearts = [
  { id: 1, left: '10%', top: '18%', delay: 0.2 },
  { id: 2, left: '82%', top: '16%', delay: 0.7 },
  { id: 3, left: '18%', top: '74%', delay: 1.1 },
  { id: 4, left: '78%', top: '72%', delay: 1.4 },
];

export function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-xl"
          style={{ left: heart.left, top: heart.top }}
          animate={{ y: [0, -18, 0], opacity: [0.35, 0.9, 0.35], scale: [0.9, 1.1, 0.9] }}
          transition={{ duration: 3.2, repeat: Number.POSITIVE_INFINITY, delay: heart.delay, ease: 'easeInOut' }}
        >
          💗
        </motion.div>
      ))}
      {[0, 1, 2, 3].map((dot) => (
        <motion.span
          key={`dot-${dot}`}
          className="absolute h-2 w-2 rounded-full bg-white/80"
          style={{ left: `${18 + dot * 18}%`, top: `${22 + dot * 12}%` }}
          animate={{ y: [0, -8, 0], opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 2.4 + dot * 0.2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
        />
      ))}
    </div>
  );
}
