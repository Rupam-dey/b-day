'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

export function GlassCard({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay }}
      className={`rounded-[2rem] border border-white/35 bg-white/15 p-6 shadow-[0_20px_60px_rgba(255,89,137,0.16)] backdrop-blur-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
