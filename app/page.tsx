'use client';

import { useCallback, useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Heart, Music4, PartyPopper, Send, Sparkles, AtSign, Camera } from 'lucide-react';
import { BackgroundEffects } from '@/components/background-effects';
import { ConfettiBurst } from '@/components/confetti-burst';
import { GlassCard } from '@/components/glass-card';
import { MusicPlayer } from '@/components/music-player';
import { siteContent } from '@/lib/content';
const flowermsg=[
  {icon:<Heart />,
    heading:"Your Warm Heart",
    text:"Your infinite kindness, gentle nature, and the deep warmth you, Kinza, bring into my life every single day."
  },
   {icon:<Heart />,
    heading:"Tulip Sweetness",
    text:"How your presence, Kinza, brightens up my days, making everything feel a little more magical and beautiful."
  },
   {icon:<Heart />,
    heading:"Our Shared Laughter",
    text:"The silly inside jokes, the endless laughs, and how you, Kinza, make me feel completely myself."
  },
   {icon:<Heart />,
    heading:"My Constant Inspiration",
    text:"Your unwavering belief in me, Kinza, your strength, and the beautiful way you inspire me to grow."
  }
]

function BalloonSvg() {
  return (
    <svg
      viewBox="0 0 100 140"
      className="h-[160px] w-[160px]"
      style={{ filter: 'drop-shadow(0px 8px 10px rgba(0, 0, 0, 0.18))' }}
    >
      <defs>
        <radialGradient id="g-blue" cx="32%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="25%" stopColor="#a9d4f0" stopOpacity="0.85" />
          <stop offset="75%" stopColor="#a9d4f0" stopOpacity="1" />
          <stop offset="100%" stopColor="#5fa3d1" stopOpacity="1" />
        </radialGradient>

        <radialGradient id="h-blue" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="50" cy="50" rx="38" ry="46" fill="url(#g-blue)" />
      <ellipse cx="38" cy="34" rx="11" ry="16" fill="url(#h-blue)" />
      <ellipse cx="50" cy="70" rx="28" ry="18" fill="#5fa3d1" opacity="0.18" />
      <path d="M50 96 L45 105 L55 105 Z" fill="#5fa3d1" />
      <path d="M50 105 Q44 120 50 132 Q56 124 50 140" stroke="#7fbce0" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export default function Home() {
  const [showContent, setShowContent] = useState(false);
  const [triggerConfetti, setTriggerConfetti] = useState(false);
  const [currentStep, setCurrentStep] = useState<'intro' | 'balloons' | 'cake' | 'flower'>('intro');
  const [noButtonPosition, setNoButtonPosition] = useState({ left: '72%', top: '50%' });
  const [noAttempts, setNoAttempts] = useState(0);

  const gallery = useMemo(() => siteContent.galleryImages, []);
  const timeline = useMemo(() => siteContent.timelineEvents, []);
  const messages = useMemo(() => ['Puchu', 'Makes', 'My life', 'Beautiful'], []);
  const [activeBalloonIndex, setActiveBalloonIndex] = useState(0);
  const [poppedBalloonIndexes, setPoppedBalloonIndexes] = useState<number[]>([]);
  const [showMessage, setShowMessage] = useState<number | null>(null);
  const moveNoButton = useCallback(() => {
    setNoAttempts((value) => value + 1);
    setNoButtonPosition({
      left: `${Math.random() * 70 + 15}%`,
      top: `${Math.random() * 70 + 15}%`,
    });
  }, []);

  const handleBalloonClick = (index: number) => {
    if (index !== activeBalloonIndex) return;

    setPoppedBalloonIndexes((prev) => [...prev, index]);
    setActiveBalloonIndex((prev) => prev + 1);
  };
  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.8),_transparent_36%),linear-gradient(135deg,_#fff7fb_0%,_#ffdfe9_45%,_#f3d8ff_100%)] text-[#3f1233]">
      <BackgroundEffects />
      <ConfettiBurst trigger={triggerConfetti} />

      {currentStep === 'intro' && <section className="relative flex min-h-screen items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.7),_transparent_60%)]" />
        <div className="relative z-10 flex w-full max-w-6xl flex-col items-center text-center">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mb-4 flex items-center gap-3 rounded-full border border-white/40 bg-white/20 px-4 py-2 shadow-lg backdrop-blur-xl">
            <Music4 className="h-4 w-4 text-pink-600" />
            <span className="text-sm font-medium text-pink-700">Turn on for a better experience</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="mb-4 text-4xl font-black tracking-tight text-[#4b113d] sm:text-5xl lg:text-7xl">
            Happy Birthday, {siteContent.recipientName} <span className="text-pink-500">❤️</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.25 }} className="mx-auto mb-8 max-w-2xl text-lg text-[#6f335e] sm:text-xl">
            {siteContent.birthdayMessage}
          </motion.p>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.3 }} className="mb-8 overflow-hidden rounded-[2rem] border border-white/50 bg-white/25 p-3 shadow-[0_30px_90px_rgba(247,97,146,0.2)] backdrop-blur-2xl">
            <Image src="/images/hero.svg" alt="Romantic birthday illustration" width={640} height={480} className="h-auto w-full rounded-[1.5rem] object-cover" priority />
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }} className="relative mx-auto flex min-h-20 w-full max-w-xl items-center justify-center">
            <button onClick={() => { setShowContent(true); setTriggerConfetti(true); setCurrentStep('balloons'); }} className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:translate-y-[-2px] hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]">
              <Sparkles className="h-4 w-4 transition-transform group-hover:rotate-12" />
              Yes, show me
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              style={{ left: noButtonPosition.left, top: noButtonPosition.top, transform: 'translate(-50%, -50%)' }}
              className="absolute rounded-full border border-white/60 bg-white/60 px-7 py-3.5 font-semibold text-[#7b2f57] backdrop-blur-xl transition-all hover:bg-white/90"
            >
              No, later
            </button>
          </motion.div>



          <div className="mt-8 flex justify-center">
            <MusicPlayer src={siteContent.music.src} title={siteContent.music.title} />
          </div>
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
                    className={`flex flex-col items-center justify-center rounded-[2rem] border border-white/40 bg-white/25 p-4 shadow-[0_18px_50px_rgba(255,89,137,0.12)] transition ${isActive ? 'cursor-pointer hover:-translate-y-1' : 'cursor-default'} ${!isActive && !isPopped ? 'opacity-60' : ''}`}
                    disabled={!isActive}
                  >
                    {isPopped ? (
                      <div className="flex h-[160px] w-[160px] items-center justify-center rounded-full bg-gradient-to-br from-pink-200 via-white to-pink-100 text-2xl font-semibold text-[#4b113d] shadow-inner">
                        {message}
                      </div>
                    ) : (
                      <BalloonSvg />
                    )}

                    <span className="mt-4 text-sm font-semibold text-pink-600">
                      {isPopped ? 'Popped!' : isActive ? 'Tap to pop' : 'Wait for the previous balloon'}
                    </span>
                  </motion.button>
                );
              })}
            </div>
            <div className="mt-8 flex justify-center">
              <button onClick={() => setCurrentStep("cake")} className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:translate-y-[-2px] hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]">

                Continue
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
              <p>Close your eyes, Kinza, and hold a special wish in your heart</p>
            </div>
            <Image src="/cake.png" alt="Birthday cake illustration" width={288} height={288} className=" rounded-[1.5rem]" />
            <div >
              <button onClick={() => setCurrentStep("flower")} className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:translate-y-[-2px] hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]">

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
              <h2>For Kinza, who brings beauty to my world </h2>
              <p>Each button represents a reason why Kinza is so special to me</p>
            </div>
            <div className="flex gap-4 mb-8">
              {flowermsg.map((msg, index) => (
                <div onClick={() => setShowMessage(index)} className="flex flex-none size-[48px] bg-white rounded-full shadow justify-center items-center" key={index}>{msg.icon}</div>
              ))}
            </div>
            <div className="mb-8 p-4 rounded-2xl shodow bg-white max-w-[400px] text-center">
              {showMessage === null && <p>Tap the icons above to reveal why I love you, puchu...</p>}
              {showMessage !== null && <h2>{flowermsg[showMessage].heading}</h2>}
              {showMessage !== null && <p>{flowermsg[showMessage].text}</p>}
            </div>
            <Image src="/flower2.png" alt="Birthday cake illustration" width={288} height={288} className=" rounded-[1.5rem]" />
            <div >
              <button className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500 px-7 py-3.5 font-semibold text-white shadow-[0_16px_50px_rgba(255,89,137,0.35)] transition-all hover:translate-y-[-2px] hover:shadow-[0_20px_60px_rgba(255,89,137,0.45)]">

                Continue
              </button>
            </div>
          </motion.section>
        }
      </AnimatePresence>

      {/* <AnimatePresence>
        {showContent ? (
          <motion.div initial={{ opacity: 0, y: 80 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 80 }} transition={{ duration: 0.8 }} className="px-4 py-10 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-8">
              <GlassCard delay={0.05} className="relative overflow-hidden">
                <div className="absolute inset-x-0 top-3 flex justify-center gap-3 text-3xl">
                  <span className="animate-bounce">🎈</span>
                  <span className="animate-bounce delay-150">🎈</span>
                  <span className="animate-bounce delay-300">🎈</span>
                </div>
                <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center">
                  <div className="flex-1">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-200/60 bg-white/60 px-3 py-1 text-sm font-semibold text-pink-600">
                      <Heart className="h-4 w-4" />
                      Balloon surprise
                    </div>
                    <h2 className="mb-4 text-3xl font-bold text-[#4b113d] sm:text-4xl">A little birthday pop just for you</h2>
                    <p className="text-lg leading-8 text-[#6f335e]">{siteContent.birthdayMessage}</p>
                  </div>
                  <motion.div initial={{ scale: 0.95, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="rounded-[2rem] border border-white/50 bg-white/30 p-4 shadow-inner">
                    <Image src="/images/letter.svg" alt="Romantic letter illustration" width={420} height={300} className="h-auto w-full rounded-[1.5rem]" />
                  </motion.div>
                </div>
              </GlassCard>

              <GlassCard delay={0.1} className="flex flex-col gap-6 lg:flex-row lg:items-center">
                <div className="flex-1">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-pink-200/60 bg-white/60 px-3 py-1 text-sm font-semibold text-pink-600">
                    <Heart className="h-4 w-4" />
                    A little love note
                  </div>
                  <h2 className="mb-4 text-3xl font-bold text-[#4b113d] sm:text-4xl">For my favorite birthday girl</h2>
                  <p className="text-lg leading-8 text-[#6f335e]">{siteContent.loveLetter}</p>
                </div>
                <motion.div initial={{ scale: 0.95, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="rounded-[2rem] border border-white/50 bg-white/30 p-4 shadow-inner">
                  <Image src="/images/letter.svg" alt="Romantic letter illustration" width={420} height={300} className="h-auto w-full rounded-[1.5rem]" />
                </motion.div>
              </GlassCard>

              <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <GlassCard delay={0.15} className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Memories</p>
                      <h3 className="text-2xl font-bold text-[#4b113d]">A timeline of our sweetest moments</h3>
                    </div>
                    <div className="rounded-full bg-white/60 p-3 text-pink-500 shadow-sm">
                      <Sparkles className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    {timeline.map((item, index) => (
                      <motion.div key={item.title} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.55, delay: index * 0.1 }} className="rounded-[1.5rem] border border-white/40 bg-white/30 p-5 shadow-sm">
                        <div className="mb-2 flex items-center justify-between">
                          <h4 className="text-lg font-semibold text-[#4b113d]">{item.title}</h4>
                          <span className="rounded-full bg-pink-500/10 px-3 py-1 text-sm font-medium text-pink-600">{item.date}</span>
                        </div>
                        <p className="text-sm leading-7 text-[#6f335e]">{item.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </GlassCard>

                <GlassCard delay={0.2} className="space-y-6">
                  <div className="rounded-[1.75rem] border border-white/40 bg-gradient-to-br from-white/60 to-pink-100/45 p-6">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Little wishes</p>
                    <h3 className="text-2xl font-bold text-[#4b113d]">May this year feel as soft as your favorite dream</h3>
                    <p className="mt-4 text-base leading-8 text-[#6f335e]">I hope your birthday is wrapped in laughter, candlelight, and all the love you give to everyone around you.</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      <span className="rounded-full border border-pink-200 bg-white/70 px-3 py-2 text-sm font-medium text-pink-600">Dream big</span>
                      <span className="rounded-full border border-pink-200 bg-white/70 px-3 py-2 text-sm font-medium text-pink-600">Be adored</span>
                      <span className="rounded-full border border-pink-200 bg-white/70 px-3 py-2 text-sm font-medium text-pink-600">Stay glowing</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-[1.5rem] border border-white/40 bg-white/30 p-5">
                    <div>
                      <p className="text-sm font-semibold text-pink-500">From your love</p>
                      <p className="text-xl font-semibold text-[#4b113d]">{siteContent.senderName}</p>
                    </div>
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="rounded-full bg-pink-500 p-3 text-white shadow-lg">
                      <Send className="h-4 w-4" />
                    </motion.button>
                  </div>
                </GlassCard>
              </div>

              <GlassCard delay={0.25} className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.35em] text-pink-500">Gallery</p>
                    <h3 className="text-2xl font-bold text-[#4b113d]">A few cherished snapshots</h3>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-pink-200/70 bg-white/60 px-3 py-2 text-sm font-medium text-pink-600">
                    <PartyPopper className="h-4 w-4" />
                    Soft moments, forever remembered
                  </div>
                </div>
                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                  {gallery.map((item, index) => (
                    <motion.div key={item.src} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: index * 0.13 }} whileHover={{ y: -8, scale: 1.03 }} className="group overflow-hidden rounded-[1.75rem] border border-white/40 bg-white/25 shadow-[0_18px_50px_rgba(255,89,137,0.12)]">
                      <div className="overflow-hidden">
                        <Image src={item.src} alt={item.alt} width={320} height={260} className="h-56 w-full object-cover transition duration-500 group-hover:scale-110" />
                      </div>
                      <div className="p-4">
                        <p className="text-lg font-semibold text-[#4b113d]">{item.title}</p>
                        <p className="text-sm leading-7 text-[#6f335e]">{item.alt}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>

              <footer className="flex flex-col items-center justify-between gap-4 rounded-[2rem] border border-white/40 bg-white/20 px-6 py-6 text-center text-sm text-[#6f335e] shadow-[0_18px_50px_rgba(255,89,137,0.12)] backdrop-blur-2xl sm:flex-row">
                <p>Made with love for {siteContent.recipientName} on her special day.</p>
                <div className="flex items-center gap-3">
                  <a href={siteContent.socialLinks.instagram} aria-label="Instagram" className="rounded-full border border-white/50 bg-white/50 p-2 text-pink-500 transition hover:bg-white"><Camera className="h-4 w-4" /></a>
                  <a href={siteContent.socialLinks.twitter} aria-label="Twitter" className="rounded-full border border-white/50 bg-white/50 p-2 text-pink-500 transition hover:bg-white"><AtSign className="h-4 w-4" /></a>
                </div>
              </footer>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence> */}
    </main>
  );
}
