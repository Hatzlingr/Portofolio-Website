'use client';

import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

const GLYPHS = '01/:._<>#[]{}';

interface CipherTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

export function CipherText({
  text,
  className = '',
  durationMs = 280,
}: CipherTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);
  const [rendered, setRendered] = useState(text);

  useEffect(() => {
    if (isReduced) return;

    const totalSteps = 8;
    const stepMs = Math.max(24, Math.floor(durationMs / totalSteps));
    let step = 0;

    const timer = window.setInterval(() => {
      step += 1;
      const lockedCount = Math.floor((step / totalSteps) * text.length);

      const next = text
        .split('')
        .map((char, index) => {
          if (char === ' ' || index < lockedCount) {
            return char;
          }
          const glyphIndex = (index * 7 + step * 3) % GLYPHS.length;
          return GLYPHS[glyphIndex];
        })
        .join('');

      setRendered(next);

      if (step >= totalSteps) {
        window.clearInterval(timer);
        setRendered(text);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [text, durationMs, isReduced]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">{isReduced ? text : rendered}</span>
    </span>
  );
}
