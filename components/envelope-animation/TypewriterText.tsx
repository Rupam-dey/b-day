'use client';

import { useEffect, useState } from 'react';

type TypewriterTextProps = {
  lines: string[];
  isActive: boolean;
};

export function TypewriterText({ lines, isActive }: TypewriterTextProps) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isActive) {
      setDisplayedLines([]);
      setLineIndex(0);
      setCharIndex(0);
      setIsComplete(false);
      return;
    }

    if (lineIndex >= lines.length) {
      setIsComplete(true);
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
      }, 28);
      return () => window.clearTimeout(timeout);
    }

    const timeout = window.setTimeout(() => {
      setLineIndex((prev) => prev + 1);
      setCharIndex(0);
    }, 320);
    return () => window.clearTimeout(timeout);
  }, [charIndex, isActive, lineIndex, lines]);

  return (
    <div className="mt-4 min-h-[120px] text-left text-base leading-8 text-[#5b2440] sm:text-lg">
      {displayedLines.map((line, index) => (
        <div key={`${line}-${index}`} className="whitespace-pre-wrap">
          {line}
        </div>
      ))}
      {!isComplete && isActive && (
        <span className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-rose-500 align-middle" />
      )}
    </div>
  );
}
