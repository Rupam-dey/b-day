'use client';

import { useCallback, useEffect, useId, useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, MousePointer2, Music4, Smile, Sparkles, Star, X } from 'lucide-react';
import { BackgroundEffects } from '@/components/background-effects';
import { ConfettiBurst } from '@/components/confetti-burst';
import { MusicPlayer } from '@/components/music-player';
import { PremiumEnvelope } from '@/components/envelope-animation/PremiumEnvelope';
import { siteContent } from '@/lib/content';
import { GlassCard } from '@/components/glass-card';
const flowermsg=[
  {icon:<Heart className="h-5 w-5 text-red-500" />, headingIcon:'💖', indicatorClass:null,
    heading:"Your Warm Heart",
    text:"Your infinite kindness, gentle nature, and the deep warmth you, Puchu, bring into my life every single day."
  },
   {icon:<Sparkles className="h-5 w-5 text-pink-500" />, headingIcon:'🌷', indicatorClass:"bg-pink-500",
    heading:"Tulip Sweetness",
    text:"How your presence, Puchu, brightens up my days, making everything feel a little more magical and beautiful."
  },
   {icon:<Smile className="h-5 w-5 text-amber-500" />, headingIcon:'😊', indicatorClass:"bg-amber-400",
    heading:"Our Shared Laughter",
    text:"The silly inside jokes, the endless laughs, and how you, Puchu, make me feel completely myself."
  },
   {icon:<Star className="h-5 w-5 text-purple-500" />, headingIcon:'🌟', indicatorClass:"bg-purple-500",
    heading:"My Constant Inspiration",
    text:"Your unwavering belief in me, Puchu, your strength, and the beautiful way you inspire me to grow."
  }
]

type BalloonPalette = {
  base: string;
  edge: string;
  string: string;
};

const balloonPalettes: BalloonPalette[] = [
  { base: '#a9d4f0', edge: '#5fa3d1', string: '#7fbce0' },
  { base: '#f3b5c3', edge: '#d87591', string: '#df8ba0' },
  { base: '#b8e3c9', edge: '#6eae8b', string: '#79bd91' },
  { base: '#cbb8ea', edge: '#9274c2', string: '#a48bd3' },
];

const galleryPhotoNumbers = [1, 2, 3, 4, 5, 7, 8, 9];
const experienceSteps = ['intro', 'balloons', 'cake', 'flower', 'letter', 'gallery', 'video', 'final'] as const;
type ExperienceStep = (typeof experienceSteps)[number];

const isExperienceStep = (value: string | null): value is ExperienceStep =>
  experienceSteps.some((step) => step === value);

function BalloonSvg({ palette }: { palette: BalloonPalette }) {
  const gradientId = useId().replace(/:/g, '');

  return (
    <svg
      viewBox="0 0 100 140"
      className="h-[160px] w-[160px]"
      style={{ filter: 'drop-shadow(0px 8px 10px rgba(0, 0, 0, 0.18))' }}
    >
      <defs>
        <radialGradient id={`${gradientId}-balloon`} cx="32%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="25%" stopColor={palette.base} stopOpacity="0.85" />
          <stop offset="75%" stopColor={palette.base} stopOpacity="1" />
          <stop offset="100%" stopColor={palette.edge} stopOpacity="1" />
        </radialGradient>

        <radialGradient id={`${gradientId}-highlight`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="50" cy="50" rx="38" ry="46" fill={`url(#${gradientId}-balloon)`} />
      <ellipse cx="38" cy="34" rx="11" ry="16" fill={`url(#${gradientId}-highlight)`} />
      <ellipse cx="50" cy="70" rx="28" ry="18" fill={palette.edge} opacity="0.18" />
      <path d="M50 96 L45 105 L55 105 Z" fill={palette.edge} />
      <path d="M50 105 Q44 120 50 132 Q56 124 50 140" stroke={palette.string} strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [currentStep, setCurrentStep] = useState<ExperienceStep>('intro');
  const [showMusicHint, setShowMusicHint] = useState(true);
  const [noButtonPosition, setNoButtonPosition] = useState({ left: '72%', top: '50%', mobileLeft: '50%' });
  const [continueButtonPosition, setContinueButtonPosition] = useState({ left: '50%', top: '50%' });

  const messages = useMemo(() => ['Puchu', 'Makes', 'My life', 'Beautiful'], []);
  const [activeBalloonIndex, setActiveBalloonIndex] = useState(0);
  const [poppedBalloonIndexes, setPoppedBalloonIndexes] = useState<number[]>([]);
  const [showMessage, setShowMessage] = useState<number | null>(0);
  const [clickedFlowerIndexes, setClickedFlowerIndexes] = useState<number[]>([0]);
  const [flippedGalleryCards, setFlippedGalleryCards] = useState<number[]>([]);
  const [selectedGalleryPhoto, setSelectedGalleryPhoto] = useState<number | null>(null);

  const goToStep = useCallback((step: ExperienceStep, celebrate = true) => {
    setCurrentStep(step);
    setContinueButtonPosition({ left: '50%', top: '50%' });
    if (celebrate) setConfettiTrigger((current) => current + 1);
    const url = new URL(window.location.href);
    url.searchParams.set('step', step);
    window.history.pushState({ step }, '', url);
  }, []);

  useEffect(() => {
    const syncStepFromUrl = () => {
      const step = new URLSearchParams(window.location.search).get('step');
      setCurrentStep(isExperienceStep(step) ? step : 'intro');
      setContinueButtonPosition({ left: '50%', top: '50%' });
    };

    syncStepFromUrl();
    window.addEventListener('popstate', syncStepFromUrl);
    return () => window.removeEventListener('popstate', syncStepFromUrl);
  }, []);

  useEffect(() => {
    if (currentStep !== 'intro' || !showMusicHint) return;

    const timeoutId = window.setTimeout(() => setShowMusicHint(false), 10_000);
    return () => window.clearTimeout(timeoutId);
  }, [currentStep, showMusicHint]);

  useEffect(() => {
    if (selectedGalleryPhoto === null) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedGalleryPhoto(null);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedGalleryPhoto]);

  const moveNoButton = useCallback(() => {
    setNoButtonPosition({
      left: `${Math.random() * 70 + 15}%`,
      top: `${Math.random() * 70 + 15}%`,
      mobileLeft: `${Math.random() * 50 + 25}%`,
    });
  }, []);
  const moveContinueButton = useCallback(() => {
    setContinueButtonPosition({
      left: `${Math.random() * 40 + 30}%`,
      top: `${Math.random() * 30 + 35}%`,
    });
  }, []);

  const handleBalloonClick = (index: number) => {
    if (index !== activeBalloonIndex) return;

    setPoppedBalloonIndexes((prev) => [...prev, index]);
    setActiveBalloonIndex((prev) => prev + 1);
  };
  const allBalloonsPopped = poppedBalloonIndexes.length === messages.length;
  const allFlowerIconsClicked = clickedFlowerIndexes.length === flowermsg.length;
  const desiredFlowerIndex = flowermsg.findIndex((_, index) => !clickedFlowerIndexes.includes(index));
  const desiredGalleryPhoto = galleryPhotoNumbers.find((photoNumber) => !flippedGalleryCards.includes(photoNumber));
  const allGalleryCardsOpened = desiredGalleryPhoto === undefined;
  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.8),_transparent_36%),linear-gradient(135deg,_#fff7fb_0%,_#ffdfe9_45%,_#f3d8ff_100%)] text-[#3f1233]">
      <BackgroundEffects />
      <ConfettiBurst trigger={confettiTrigger} />
      <div className="absolute right-4 top-4 z-50">
        <MusicPlayer
          src={siteContent.music.src}
          showClickHint={showMusicHint && currentStep === 'intro'}
          onMusicButtonClick={() => setShowMusicHint(false)}
        />
      </div>

      {currentStep === 'intro' && <section className="relative flex min-h-screen items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_60%)]" />
        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-4 flex items-center gap-3 rounded-full border border-white/40 bg-white/20 px-4 py-2 shadow-lg backdrop-blur-xl">
            <Music4 className="h-4 w-4 text-pink-600" />
            <span className="text-sm font-medium text-pink-700">Turn on music for a better experience</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="mb-4 text-4xl font-black tracking-tight text-[#4b113d] sm:text-5xl lg:text-7xl">
            Happy Birthday, {siteContent.recipientName} <span className="text-pink-500">❤️</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="mx-auto mb-8 max-w-2xl text-lg text-[#6f335e] sm:text-xl">
            {siteContent.birthdayMessage}
          </motion.p>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.3 }} className="mb-8 overflow-hidden rounded-[2rem] border border-white/50 bg-white/25 p-3 shadow-[0_30px_90px_rgba(247,97,146,0.2)] backdrop-blur-2xl">
            <Image src="/hbd-1st.jpg" alt="Birthday illustration with two friends and a cake" width={640} height={640} className="h-auto w-full rounded-[1.5rem] object-cover" priority />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="relative mx-auto flex min-h-28 w-full max-w-xl flex-col items-center justify-center gap-4 sm:min-h-20 sm:flex-row sm:gap-0">
            <button onClick={() => { setShowContent(true); goToStep('balloons'); }} className="group flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:translate-y-[-2px] hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]">
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
              Continue
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <div className="relative flex h-14 w-full items-center justify-center sm:contents">
              <button
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                style={{
                  '--no-button-left': noButtonPosition.left,
                  '--no-button-top': noButtonPosition.top,
                  '--no-button-mobile-left': noButtonPosition.mobileLeft,
                } as CSSProperties & Record<'--no-button-left' | '--no-button-top' | '--no-button-mobile-left', string>}
                className="absolute left-[var(--no-button-mobile-left)] top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-white/60 bg-white/60 px-7 py-3.5 font-semibold text-[#7b2f57] backdrop-blur-xl transition-all hover:bg-white/90 sm:left-[var(--no-button-left)] sm:top-[var(--no-button-top)]"
              >
                No, later
              </button>
            </div>
          </motion.div>
        </div>
      </section>}

      <AnimatePresence mode="wait">
        {currentStep === 'balloons' ? (
          <motion.section
            key="balloons"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-8 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-pink-500">A gentle reminder</p>
              <h2 className="mt-2 text-3xl font-bold text-[#4b113d] sm:text-4xl">Pop the balloons</h2>
              <p className="mt-3 text-lg text-[#6f335e]">Tap each balloon in order to reveal a sweet message from my heart.</p>
            </div>

            <div className="grid grid-cols-2 gap-6 sm:gap-8">
              {messages.map((message, index) => {
                const isPopped = poppedBalloonIndexes.includes(index);
                const isActive = index === activeBalloonIndex && !isPopped;

                return (
                  <motion.button
                    key={message}
                    type="button"
                    onClick={() => handleBalloonClick(index)}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: index * 0.08 }}
                    className={`relative flex flex-col items-center justify-center transition ${isPopped ? 'rounded-none border-0 bg-transparent p-0 shadow-none' : 'rounded-[2rem] border border-white/40 bg-white/25 p-4 shadow-[0_18px_50px_rgba(255,89,137,0.12)]'} ${isActive ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'} ${!isActive && !isPopped ? 'opacity-60' : ''}`}
                    disabled={!isActive}
                  >
                    {isActive && (
                      <motion.span
                        aria-hidden="true"
                        animate={{ x: [0, -5, 0], y: [0, -5, 0], scale: [1, 1.08, 1] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                        className="pointer-events-none absolute bottom-7 right-7 z-10 text-pink-600"
                      >
                        <MousePointer2 className="h-7 w-7 fill-white drop-shadow-lg" />
                      </motion.span>
                    )}
                    {isPopped ? (
                      <div className="relative flex h-[160px] w-[160px] flex-col items-center justify-center rounded-full border border-pink-200/80 bg-gradient-to-br from-pink-100 via-white to-rose-100 p-4 text-center shadow-[inset_0_4px_18px_rgba(247,97,146,0.16),0_8px_24px_rgba(247,97,146,0.12)]">
                        <motion.span
                          aria-hidden="true"
                          animate={{ x: [0, -4, 1, 0], y: [0, -5, 0], rotate: [0, 12, -6, 0], opacity: [0.65, 1, 0.65] }}
                          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                          className="absolute left-7 top-6 text-pink-300"
                        >
                          ✦
                        </motion.span>
                        <motion.span
                          aria-hidden="true"
                          animate={{ x: [0, 4, 0], y: [0, 5, -2, 0], rotate: [0, -12, 0], opacity: [0.65, 1, 0.65] }}
                          transition={{ duration: 2.8, delay: 0.35, repeat: Infinity, ease: 'easeInOut' }}
                          className="absolute right-7 top-8 text-rose-300"
                        >
                          ✦
                        </motion.span>
                        <motion.span
                          animate={{ scale: [1, 1.18, 1], y: [0, -1, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                          className="mb-2 inline-flex"
                        >
                          <Heart aria-hidden="true" className="h-6 w-6 fill-pink-400 text-pink-400" />
                        </motion.span>
                        <span
                          className="text-xl italic text-[#4b113d]"
                          style={{ fontFamily: '"Segoe Script", "Brush Script MT", cursive' }}
                        >
                          {message}
                        </span>
                      </div>
                    ) : (
                      <BalloonSvg palette={balloonPalettes[index]} />
                    )}

                    <span className="mt-4 text-sm font-semibold text-pink-600">
                      {isPopped ? 'Popped!' : isActive ? 'Tap to pop' : 'Wait for the previous balloon'}
                    </span>
                  </motion.button>
                );
              })}
            </div>
            <div className="relative mt-8 flex h-14 w-64 items-center justify-center">
              <button
                type="button"
                aria-disabled={!allBalloonsPopped}
                onMouseEnter={() => {
                  if (!allBalloonsPopped) moveContinueButton();
                }}
                onClick={() => {
                  if (!allBalloonsPopped) {
                    moveContinueButton();
                    return;
                  }
                  goToStep('cake');
                }}
                style={!allBalloonsPopped ? {
                  position: 'absolute',
                  left: continueButtonPosition.left,
                  top: continueButtonPosition.top,
                  transform: 'translate(-50%, -50%)',
                } : undefined}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.section>
        ) : null}
        {currentStep === 'cake' &&
          <motion.section
            key="balloons"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-8 text-center">
              <h2>Make a wish Puchu</h2>
              <p>Close your eyes, Puchu, and hold a special wish in your heart</p>
            </div>
            <Image src="/cake.png" alt="Birthday cake illustration" width={288} height={288} className=" rounded-[1.5rem]" />
            <div >
              <button onClick={() => goToStep('flower')} className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:translate-y-[-2px] hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]">

                Continue
              </button>
            </div>
          </motion.section>
        }
        {currentStep === 'flower' &&
          <motion.section
            key="balloons"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-8 text-center">
              <h2>For Puchu, who brings beauty to my world </h2>
              <p>Each button represents a reason why Puchu is so special to me</p>
            </div>
            <div className="flex gap-4 mb-8">
              {flowermsg.map((msg, index) => (
                <div
                  className="relative"
                  key={index}
                >
                  <button
                    type="button"
                    aria-label={`Show ${msg.heading}`}
                    aria-pressed={showMessage === index}
                    disabled={!clickedFlowerIndexes.includes(index) && index !== desiredFlowerIndex}
                    onClick={() => {
                      setShowMessage(index);
                      setClickedFlowerIndexes((current) =>
                        current.includes(index) ? current : [...current, index]
                      );
                    }}
                    className="flex size-[48px] items-center justify-center rounded-full bg-white shadow disabled:cursor-default"
                  >
                    {msg.icon}
                  </button>
                  {!clickedFlowerIndexes.includes(index) && msg.indicatorClass && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.65, 1, 0.65] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className={`absolute -right-1 -top-1 size-3 rounded-full ring-2 ring-[#fff7fb] ${msg.indicatorClass}`}
                    />
                  )}
                  {index === desiredFlowerIndex && (
                    <motion.span
                      aria-hidden="true"
                      animate={{ x: [0, -4, 0], y: [0, -4, 0], scale: [1, 1.08, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="pointer-events-none absolute -bottom-2 -right-2 z-10 text-pink-600"
                    >
                      <MousePointer2 className="h-6 w-6 fill-white drop-shadow-lg" />
                    </motion.span>
                  )}
                </div>
              ))}
            </div>
            <motion.div
              animate={{ rotate: showMessage === null || showMessage % 2 === 0 ? -0.7 : 0.7 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="mx-auto mb-8 w-full max-w-[400px] rounded-2xl bg-white p-4 text-center shadow-[0_12px_36px_rgba(247,97,146,0.16)]"
            >
              {showMessage !== null && (
                <h2>
                  <span aria-hidden="true">{flowermsg[showMessage].headingIcon}</span>{' '}
                  {flowermsg[showMessage].heading}
                </h2>
              )}
              {showMessage !== null && <p>{flowermsg[showMessage].text}</p>}
            </motion.div>
            <motion.div
              animate={{ y: [0, -12, 0], rotate: [0, 1, 0, -1, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Image src="/flower2.png" alt="Bouquet of red roses wrapped in pink paper" width={288} height={288} className="rounded-[1.5rem]" />
            </motion.div>
            <div className="relative mt-8 flex h-14 w-64 items-center justify-center">
              <button
                type="button"
                aria-disabled={!allFlowerIconsClicked}
                onMouseEnter={() => {
                  if (!allFlowerIconsClicked) moveContinueButton();
                }}
                onClick={() => {
                  if (!allFlowerIconsClicked) {
                    moveContinueButton();
                    return;
                  }
                  goToStep('letter');
                }}
                style={!allFlowerIconsClicked ? {
                  position: 'absolute',
                  left: continueButtonPosition.left,
                  top: continueButtonPosition.top,
                  transform: 'translate(-50%, -50%)',
                } : undefined}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.section>
        }
        {currentStep === 'gallery' && (
          <motion.section
            key="gallery"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-8 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-pink-500">Our memories</p>
              <h2 className="mt-2 text-3xl font-bold text-[#4b113d] sm:text-4xl">A few cherished snapshots</h2>
              <p className="mt-3 text-lg text-[#6f335e]">Tap a card to reveal each lovely memory.</p>
            </div>

            <GlassCard className="w-full max-w-5xl">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
                {galleryPhotoNumbers.map((photoNumber, index) => {
                  const displayNumber = index + 1;
                  const isFlipped = flippedGalleryCards.includes(photoNumber);

                  return (
                    <div key={photoNumber} className="aspect-[4/5]" style={{ perspective: '1200px' }}>
                      <motion.button
                        type="button"
                        aria-label={`${isFlipped ? 'Open' : 'Reveal'} memory ${displayNumber}${isFlipped ? ' full size' : ''}`}
                        aria-pressed={isFlipped}
                        onClick={() => {
                          if (isFlipped) {
                            setSelectedGalleryPhoto(photoNumber);
                            return;
                          }

                          setFlippedGalleryCards((current) => [...current, photoNumber]);
                        }}
                        animate={{ rotateY: isFlipped ? 180 : 0 }}
                        transition={{ duration: 0.65, ease: 'easeInOut' }}
                        style={{ transformStyle: 'preserve-3d' }}
                        className="relative h-full w-full cursor-pointer rounded-[1.5rem] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pink-500"
                      >
                        {photoNumber === desiredGalleryPhoto && (
                          <motion.span
                            aria-hidden="true"
                            animate={{ x: [0, -5, 0], y: [0, -5, 0], scale: [1, 1.08, 1] }}
                            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                            className="pointer-events-none absolute bottom-7 right-7 z-10 text-pink-600"
                          >
                            <MousePointer2 className="h-7 w-7 fill-white drop-shadow-lg" />
                          </motion.span>
                        )}
                        <div
                          aria-hidden={isFlipped}
                          style={{ backfaceVisibility: 'hidden' }}
                          className="memory-card-front absolute inset-0 flex flex-col items-center justify-center rounded-[1.5rem] border border-white/60 bg-gradient-to-br from-pink-200 via-white to-fuchsia-100 p-4 text-center shadow-[0_18px_50px_rgba(255,89,137,0.18)]"
                        >
                          <span className="mb-3 text-3xl text-pink-500">♡</span>
                          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-pink-600">
                            Memory {String(displayNumber).padStart(2, '0')}
                          </span>
                          <span className="mt-2 text-xs text-[#6f335e]">Tap to reveal</span>
                        </div>
                        <div
                          aria-hidden={!isFlipped}
                          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                          className="absolute inset-0 overflow-hidden rounded-[1.5rem] border border-white/60 bg-white/40 shadow-[0_18px_50px_rgba(255,89,137,0.18)]"
                        >
                          <Image
                            src={`/sanchitas-pic/pic-${photoNumber}.jpeg`}
                            alt={`Memory ${photoNumber}`}
                            fill
                            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 280px"
                            loading="eager"
                            className={`object-cover ${(photoNumber === 8) ? 'object-bottom' :(photoNumber === 9) ?'object-center': 'object-top'}`}
                          />
                        </div>
                      </motion.button>
                    </div>
                  );
                })}
              </div>
            </GlassCard>
            <div className="relative mt-8 flex h-14 w-64 items-center justify-center">
              <button
                type="button"
                aria-disabled={!allGalleryCardsOpened}
                onMouseEnter={() => {
                  if (!allGalleryCardsOpened) moveContinueButton();
                }}
                onClick={() => {
                  if (!allGalleryCardsOpened) {
                    moveContinueButton();
                    return;
                  }
                  goToStep('video');
                }}
                style={!allGalleryCardsOpened ? {
                  position: 'absolute',
                  left: continueButtonPosition.left,
                  top: continueButtonPosition.top,
                  transform: 'translate(-50%, -50%)',
                } : undefined}
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]"
              >
                Continue
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.section>
        )}
        {currentStep === 'video' && (
          <motion.section
            key="video"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8"
          >
            <div className="mb-8 text-center">
              <p className="text-sm uppercase tracking-[0.35em] text-pink-500">A little surprise</p>
              <h2 className="mt-2 text-3xl font-bold text-[#4b113d] sm:text-4xl">A living portrait for you</h2>
              <p className="mt-3 text-lg text-[#6f335e]">Watch this portrait come to life.</p>
            </div>

            <div className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/60 bg-black shadow-[0_24px_70px_rgba(75,17,61,0.22)]">
              <iframe
                src="https://live-potrait.netlify.app/"
                title="Living ASCII portrait"
                allow="autoplay; picture-in-picture"
                allowFullScreen
                loading="eager"
                referrerPolicy="strict-origin-when-cross-origin"
                className="aspect-[4/3] w-full border-0 sm:aspect-video"
              />
            </div>

            <button
              type="button"
              onClick={() => goToStep('final')}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition hover:-translate-y-0.5"
            >
              Continue
              <ArrowRight className="h-4 w-4" />
            </button>


          </motion.section>
        )}
        {currentStep === 'final' && (
          <motion.section
            key="final"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7 }}
            className="relative flex min-h-screen flex-col items-center justify-center px-4 py-12 text-center sm:px-6"
          >
            <div className="relative mb-8 rounded-[2rem] border border-white/70 bg-white p-3 shadow-[0_24px_70px_rgba(247,97,146,0.2)]">
              <Image
                src="/final.png"
                alt="A sweet couple sharing a kiss, surrounded by hearts"
                width={735}
                height={735}
                className="h-56 w-56 rounded-[1.5rem] object-contain sm:h-64 sm:w-64"
              />
              <span className="absolute -right-3 -top-3 rounded-full bg-pink-500 p-3 text-white shadow-lg">
                <Heart className="h-5 w-5 fill-white text-white" />
              </span>
            </div>

            <h2
              className="text-4xl text-pink-500 sm:text-5xl"
              style={{ fontFamily: '"Segoe Script", "Brush Script MT", cursive' }}
            >
              Lots of love for Puchu
            </h2>
            <Heart className="my-3 h-8 w-8 fill-pink-400 text-pink-400" />
            <p className="max-w-xl font-serif text-lg italic leading-relaxed text-rose-700">
              Once again, Happy Birthday, Puchu! 💕 Puchu, you mean everything to me, and I hope this little surprise made you smile.
            </p>

            <button
              type="button"
              onClick={() => {
                goToStep('intro', false);
                setShowContent(false);
                setActiveBalloonIndex(0);
                setPoppedBalloonIndexes([]);
                setShowMessage(0);
                setClickedFlowerIndexes([0]);
                setFlippedGalleryCards([]);
                setSelectedGalleryPhoto(null);
              }}
              className="mt-8 rounded-full border border-pink-200 bg-white/80 px-6 py-3 font-medium text-rose-700 shadow-sm transition hover:bg-white"
            >
              ↻ Replay
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedGalleryPhoto !== null && (
          <motion.div
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedGalleryPhoto(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`Memory ${selectedGalleryPhoto}`}
              initial={{ scale: 0.95, y: 12 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 12 }}
              onClick={(event) => event.stopPropagation()}
              className="relative w-fit max-w-[92vw] overflow-hidden rounded-2xl"
            >
              <img
                src={`/sanchitas-pic/pic-${selectedGalleryPhoto}.jpeg`}
                alt={`Memory ${selectedGalleryPhoto}`}
                loading="eager"
                className="block max-h-[85vh] max-w-[92vw] rounded-2xl"
              />
              <button
                type="button"
                aria-label="Close image"
                onClick={() => setSelectedGalleryPhoto(null)}
                className="absolute right-2 top-2 rounded-full bg-white/90 p-2 text-[#4b113d] shadow-lg transition hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {currentStep === 'letter' && <PremiumEnvelope onContinue={() => goToStep('gallery')} />}

    </main>
  );
}
