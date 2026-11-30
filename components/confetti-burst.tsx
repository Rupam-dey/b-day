'use client';

import { useEffect } from 'react';
import confetti from 'canvas-confetti';

export function ConfettiBurst({ trigger }: { trigger: number }) {
  useEffect(() => {
    if (trigger === 0) return;
    confetti({
      particleCount: 180,
      spread: 90,
      origin: { y: 0.2 },
      colors: ['#ff5d8f', '#ffb3c1', '#ffd6a5', '#ffffff', '#caa3ff'],
    });
  }, [trigger]);

  return null;
}
