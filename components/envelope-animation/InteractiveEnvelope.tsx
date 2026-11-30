'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Envelope } from './Envelope';
import { FloatingParticles } from './FloatingParticles';
import { Letter } from './Letter';
import { TypewriterText } from './TypewriterText';

const letterLines = [
  'My dearest love,',
  'You make every ordinary moment feel luminous 🌷',
  'I hope this tiny envelope brings a smile to your face today.',
  'Happy birthday, and may your day be wrapped in joy, sweetness, and endless affection 💖',
  'With all my love,',
  'Your forever admirer',
];

const floatingHearts = [
  { id: 1, left: '12%', top: '24%', delay: 0.1 },
  { id: 2, left: '78%', top: '18%', delay: 0.4 },
  { id: 3, left: '18%', top: '72%', delay: 0.7 },
  { id: 4, left: '84%', top: '70%', delay: 1.1 },
];

export function InteractiveEnvelope() {
  const [isHovered, setIsHovered] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const [showTyping, setShowTyping] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setShowLetter(false);
      setShowTyping(false);
      return;
    }

    const letterTimer = window.setTimeout(() => setShowLetter(true), 420);
    const typingTimer = window.setTimeout(() => setShowTyping(true), 860);

    return () => {
      window.clearTimeout(letterTimer);
      window.clearTimeout(typingTimer);
    };
  }, [isOpen]);

  const handleToggle = () => {
    if (isOpen) return;

    setHasOpened(true);
    setIsOpen(true);
    setShowLetter(false);
    setShowTyping(false);
  };

  const glowMotion = useMemo(
    () => ({
      scale: isHovered && !isOpen ? [1, 1.03, 1] : isOpen ? 1.04 : 1,
      opacity: isOpen ? 0.85 : 0.6,
    }),
    [isHovered, isOpen]
  );

  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_transparent_55%),linear-gradient(135deg,_#fff8fb_0%,_#ffe4ec_45%,_#f7d9ff_100%)] px-4 py-16 sm:px-6 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.4),_transparent_70%)]" />
      <motion.div
        animate={glowMotion}
        transition={{ duration: 1.8, ease: 'easeInOut' }}
        className="absolute h-[420px] w-[420px] rounded-full bg-pink-200/40 blur-[120px]"
      />
      <FloatingParticles />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/55 px-4 py-2 text-sm font-medium text-pink-700 shadow-[0_10px_30px_rgba(244,114,182,0.12)] backdrop-blur-xl"
        >
          <Sparkles className="h-4 w-4" />
          A cinematic love letter experience
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.06 }}
          className="mb-4 text-4xl font-black tracking-tight text-[#4b113d] sm:text-5xl lg:text-7xl"
        >
          Open the envelope <span className="text-rose-500">and let it bloom</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="mb-10 max-w-2xl text-lg text-[#6f335e] sm:text-xl"
        >
          A romantic, premium reveal built with motion and layered depth to feel like a heartfelt secret being unveiled.
        </motion.p>

        <div className="relative flex w-full justify-center">
          <div className="relative flex h-[420px] w-full max-w-[420px] items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute inset-0 rounded-[3rem] border border-white/60 bg-white/30 shadow-[0_30px_90px_rgba(244,114,182,0.16)] backdrop-blur-2xl"
            />

            <AnimatePresence>
              {hasOpened && (
                <>
                  {floatingHearts.map((heart) => (
                    <motion.div
                      key={heart.id}
                      initial={{ opacity: 0, y: 0, scale: 0.8 }}
                      animate={{ opacity: [0, 1, 0], y: [-10, -60, -90], x: [0, 6, -8], scale: [0.8, 1.1, 1.4] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 2.1, delay: heart.delay, ease: 'easeOut' }}
                      className="absolute text-2xl"
                      style={{ left: heart.left, top: heart.top }}
                    >
                      💗
                    </motion.div>
                  ))}
                </>
              )}
            </AnimatePresence>

            <div className="relative z-20 w-full max-w-[340px]">
              <motion.div
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                className="relative"
              >
                <Envelope isOpen={isOpen} isHovered={isHovered} onToggle={handleToggle} />
                <Letter isVisible={showLetter}>
                  <div className="space-y-3">
                    <p className="text-[0.95rem] font-semibold uppercase tracking-[0.3em] text-rose-400">A little note for you</p>
                    <TypewriterText lines={letterLines} isActive={showTyping} />
                  </div>
                </Letter>
              </motion.div>
            </div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-6 text-sm font-medium uppercase tracking-[0.3em] text-pink-600"
        >
          {isOpen ? 'Your letter is shining' : 'Tap to open'}
        </motion.p>
      </div>
    </section>
  );
}
