'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { MousePointer2, Volume2, VolumeX } from 'lucide-react';

export function MusicPlayer({
  src,
  showClickHint,
  onMusicButtonClick,
}: {
  src: string;
  showClickHint: boolean;
  onMusicButtonClick: () => void;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleInteraction = (event: Event) => {
      const target = event.target;
      if (
        target instanceof Element &&
        target.closest('[data-music-toggle]')
      ) {
        return;
      }

      if (audio.paused) {
        audio.play().then(
          () => setIsPlaying(true),
          () => setIsPlaying(false),
        );
      }
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    document.addEventListener('pointerdown', handleInteraction);
    document.addEventListener('keydown', handleInteraction);
    audio.play().then(
      () => setIsPlaying(true),
      () => setIsPlaying(false),
    );
    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      document.removeEventListener('pointerdown', handleInteraction);
      document.removeEventListener('keydown', handleInteraction);
    };
  }, []);

  const toggleMute = async () => {
    onMusicButtonClick();
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.muted = !audio.muted;
      setIsMuted(audio.muted);
      return;
    }

    audio.muted = false;
    setIsMuted(false);
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} autoPlay preload="auto" loop />
      <motion.button
        type="button"
        data-music-toggle
        whileTap={{ scale: 0.95 }}
        whileHover={{ scale: 1.05 }}
        onClick={toggleMute}
        className={`flex h-12 w-12 items-center justify-center rounded-full shadow-lg transition-colors ${
          isPlaying && !isMuted ? 'bg-pink-500' : 'bg-white'
        } relative`}
        aria-label={
          !isPlaying ? 'Play music' : isMuted ? 'Unmute music' : 'Mute music'
        }
        aria-pressed={isMuted}
      >
        {isPlaying && !isMuted ? (
          <Volume2 className="h-5 w-5 text-white" />
        ) : (
          <VolumeX className="h-5 w-5 text-pink-500" />
        )}
        {showClickHint && (
          <motion.span
            aria-hidden="true"
            animate={{ x: [0, -5, 0], y: [0, -5, 0], scale: [1, 1.08, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -bottom-2 -right-2 z-10 text-pink-600"
          >
            <MousePointer2 className="h-7 w-7 fill-white drop-shadow-lg" />
          </motion.span>
        )}
      </motion.button>
    </>
  );
}
