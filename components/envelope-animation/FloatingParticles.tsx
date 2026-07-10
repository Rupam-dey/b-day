'use client';

import { motion } from 'framer-motion';

const particles = [
  { id: 1, left: '10%', top: '20%', delay: 0, size: 8 },
  { id: 2, left: '20%', top: '70%', delay: 0.7, size: 10 },
  { id: 3, left: '78%', top: '24%', delay: 1.1, size: 7 },
  { id: 4, left: '84%', top: '68%', delay: 1.6, size: 9 },
];

export function FloatingParticles() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-white/80"
          style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size }}
          animate={{ y: [0, -10, 0], opacity: [0.5, 1, 0.5], scale: [0.9, 1.15, 0.9] }}
          transition={{ duration: 3.2 + particle.delay, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut', delay: particle.delay }}
        />
      ))}
    </div>
  );
}
