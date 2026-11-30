'use client';

import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { EnvelopeFlap } from './EnvelopeFlap';
import { FloatingParticles } from './FloatingParticles';
import { HeartSeal } from './HeartSeal';
import { Letter } from './Letter';
import { TypewriterText } from './TypewriterText';

type EnvelopeState = 'closed' | 'opening' | 'opened';

const letterLines = [
  'My dearest love,',
  'Every moment with you feels like magic ✨',
  'This envelope holds all the warmth and affection',
  'that my heart holds for you, today and always 💖',
  'With infinite love,',
  'Forever yours',
  'Your Rupus'
];

export function PremiumEnvelope({ onContinue }: { onContinue: () => void }) {
  const [status, setStatus] = useState<EnvelopeState>('closed');
  const [isHovered, setIsHovered] = useState(false);
  const [showTyping, setShowTyping] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [isLetterComplete, setIsLetterComplete] = useState(false);
  const [continueButtonPosition, setContinueButtonPosition] = useState({ left: '50%', top: '50%' });
  const envelopeControls = useAnimationControls();

  const moveContinueButton = useCallback(() => {
    setContinueButtonPosition({
      left: `${Math.random() * 40 + 30}%`,
      top: `${Math.random() * 30 + 35}%`,
    });
  }, []);

  const handleLetterComplete = useCallback(() => {
    setIsLetterComplete(true);
  }, []);

  useEffect(() => {
    if (status === 'closed') {
      return;
    }

    const typingTimer = window.setTimeout(() => setShowTyping(true), 650);
    return () => window.clearTimeout(typingTimer);
  }, [status]);

  const openEnvelope = () => {
    if (status !== 'closed') return;
    setHasOpened(true);
    setIsLetterComplete(false);
    setStatus('opening');
    envelopeControls.start({ y: [0, -8, 0], scale: [1, 1.02, 1], transition: { duration: 0.45, ease: 'easeOut' } });
    window.setTimeout(() => {
      setStatus('opened');
      envelopeControls.start({ y: -10, scale: 1.02, transition: { duration: 0.35, ease: 'easeOut' } });
    }, 650);
  };

  const glowMotion = useMemo(
    () => ({
      scale: isHovered && status === 'closed' ? [1, 1.03, 1] : status === 'opened' ? 1.04 : 1,
      opacity: status === 'opened' ? 0.82 : 0.58,
    }),
    [isHovered, status]
  );

  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-x-clip bg-linear-to-br from-rose-50 via-pink-50 to-rose-100 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.5),transparent_70%)]" />
      <motion.div animate={glowMotion} transition={{ duration: 1.6, ease: 'easeInOut' }} className="absolute  h-96 w-96 rounded-full bg-pink-200/35 blur-3xl" />
      <FloatingParticles />

      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center text-center">
        

       
<p>A letter carrying all my love for Puchu...</p>
        <div className="relative flex w-full justify-center">
          <motion.div
            animate={{ height: status === 'opened' ? 620 : 360 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
            className={`relative flex w-full max-w-[400px] justify-center ${status === 'opened' ? 'items-start pt-20' : 'items-center'}`}
          >
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="absolute inset-0 rounded-3xl shadow-[0_35px_100px_rgba(244,114,182,0.2)]" />

            <AnimatePresence>
              {hasOpened && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-x-6 top-6 h-24 rounded-full bg-pink-200/40 blur-3xl" />
              )}
            </AnimatePresence>

            <motion.div
              animate={status === 'opened' ? { y: -12, scale: 1.02 } : { y: [0, -6, 0], scale: 1 }}
              transition={{ duration: 2.2, repeat: status === 'closed' ? Number.POSITIVE_INFINITY : 0, ease: 'easeInOut' }}
              className="relative z-20 w-full max-w-[450px]"
              onHoverStart={() => setIsHovered(true)}
              onHoverEnd={() => setIsHovered(false)}
            >
              <motion.div animate={envelopeControls} className="relative h-[230px] w-full cursor-pointer" style={{ perspective: '1200px' }} role="button" aria-label="Open the premium envelope" onClick={openEnvelope}>
                {/* Envelope body base */}
                <div className="absolute inset-0 rounded-3xl border border-white/70 bg-linear-to-br from-rose-100 via-pink-50 to-rose-100 shadow-[0_32px_90px_rgba(244,114,182,0.24)]" />

                {/* Envelope flap */}
                <EnvelopeFlap status={status} />

                {/* Bottom half of envelope */}
                <div className="absolute inset-x-0 bottom-0 top-1/2 rounded-b-3xl border-x border-b border-white/70 bg-linear-to-b from-pink-50 to-rose-100" />

                {/* Light gradient overlay */}
                <div className="absolute inset-0 rounded-3xl bg-linear-to-b from-white/20 via-transparent to-transparent" />

                {/* Soft glow accents */}
                <div className="absolute -left-6 top-12 h-20 w-20 rounded-full bg-pink-200/25 blur-2xl" />
                <div className="absolute -right-4 bottom-8 h-24 w-24 rounded-full bg-rose-200/20 blur-3xl" />

                {/* Heart seal - positioned at center junction */}
                <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-center justify-center">
                  <HeartSeal status={status} onOpen={openEnvelope} />
                </div>

                {/* Letter content */}
                <Letter status={status}>
                  <div className="space-y-3">
                    <p className="text-xs font-semibold uppercase tracking-widest text-rose-400">A little note for you</p>
                    <div className="min-h-24 text-left text-sm leading-7 text-rose-900/80">
                      <TypewriterText
                        lines={letterLines}
                        isActive={showTyping}
                        onComplete={handleLetterComplete}
                        alignLastLine
                      />
                    </div>
                  </div>
                </Letter>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }} className="mt-8 text-xs font-semibold uppercase tracking-widest text-rose-500/80">
          {status === 'opened' ? '✨ Your letter awaits ✨' : '💝 Tap the Heart to open'}
        </motion.p>
        {status === 'opened' && (
          <div className="relative z-30 mt-6 flex h-14 w-64 items-center justify-center">
            <motion.button
              type="button"
              aria-disabled={!isLetterComplete}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              onMouseEnter={() => {
                if (!isLetterComplete) moveContinueButton();
              }}
              onClick={() => {
                if (!isLetterComplete) {
                  moveContinueButton();
                  return;
                }
                onContinue();
              }}
              style={!isLetterComplete ? {
                position: 'absolute',
                left: continueButtonPosition.left,
                top: continueButtonPosition.top,
                transform: 'translate(-50%, -50%)',
              } : undefined}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.3)] transition hover:-translate-y-0.5"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
}
