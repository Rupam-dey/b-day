'use client';

import { motion } from 'framer-motion';

type EnvelopeState = 'closed' | 'opening' | 'opened';

type EnvelopeFlapProps = {
  status: EnvelopeState;
};

export function EnvelopeFlap({ status }: EnvelopeFlapProps) {
  const rotateX = status === 'closed' ? 0 : status === 'opening' ? -160 : -180;

  return (
    <motion.div
      animate={{ rotateX, opacity: status === 'opened' ? 0.8 : 1 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-x-0 top-0 origin-bottom"
      style={{ transformStyle: 'preserve-3d', height: '48%' }}
    >
      <div className="relative h-full w-full">
        <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="flap-gradient" x1="0%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#ffc8d7" />
              <stop offset="40%" stopColor="#ffb3c8" />
              <stop offset="100%" stopColor="#ffb3c8" />
            </linearGradient>
            <filter id="flap-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.2" />
            </filter>
          </defs>
          <path d="M0 0 L200 160 L400 0 Z" fill="url(#flap-gradient)" filter="url(#flap-shadow)" />
          <path d="M20 10 L200 150 L380 10" fill="none" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 rounded-t-3xl bg-gradient-to-b from-white/30 to-transparent" />
      </div>
    </motion.div>
  );
}
