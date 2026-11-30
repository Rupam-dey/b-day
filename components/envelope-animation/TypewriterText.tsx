'use client';

import { useEffect, useState } from 'react';

type TypewriterTextProps = {
  lines: string[];
  isActive: boolean;
  onComplete?: () => void;
  alignLastLine?: boolean;
};

export function TypewriterText({ lines, isActive, onComplete, alignLastLine = false }: TypewriterTextProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const isComplete = lineIndex >= lines.length;

  useEffect(() => {
    if (!isActive) return;

    if (isComplete) {
      onComplete?.();
      return;
    }

    const currentLine = lines[lineIndex];
    if (charIndex < currentLine.length) {
      const timeout = window.setTimeout(() => {
        setDisplayedLines((prev) => {
          const next = [...prev];
          next[lineIndex] = currentLine.slice(0, charIndex + 1);
          return next;
        });
        setCharIndex((prev) => prev + 1);
      }, 30);
      return () => window.clearTimeout(timeout);
    }

    const timeout = window.setTimeout(() => {
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, 320);
    return () => window.clearTimeout(timeout);
  }, [charIndex, isActive, isComplete, lineIndex, lines, onComplete]);

  return (
    <div className="min-h-24 text-left text-sm leading-7 text-rose-900/80">
      {isActive && displayedLines.map((line, index) => (
        <div
          key={`${line}-${index}`}
          className={`whitespace-pre-wrap font-light ${alignLastLine && index === lines.length - 1 ? 'text-right' : ''}`}
        >
          {line}
        </div>
      ))}
      {isActive && !isComplete && <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-rose-500 align-middle" />}
    </div>
  );
}
