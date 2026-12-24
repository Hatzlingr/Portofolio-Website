'use client';

import React, { useState } from 'react';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';

const TOTAL_TILES = 60;
const TILE_DURATION = 0.28;
const EASE = [0.16, 1, 0.3, 1] as const;

interface TileSpec {
  index: number;
  delay: number;
  tone: 'base' | 'surface' | 'accent';
}

// Deterministic pseudo-random helper so tile timings and tones are stable across renders
function hashUnit(index: number): number {
  const x = Math.sin(index * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const TILES: TileSpec[] = Array.from({ length: TOTAL_TILES }, (_, index) => {
  const verticalProgress = index / (TOTAL_TILES - 1);
  const jitter = hashUnit(index);
  const delay = Number((verticalProgress * 0.24 + jitter * 0.14).toFixed(3));

  let tone: TileSpec['tone'] = 'base';
  if (jitter > 0.9) {
    tone = 'accent';
  } else if (jitter > 0.72) {
    tone = 'surface';
  }

  return { index, delay, tone };
});

const LAST_TILE_INDEX = TILES.reduce(
  (maxIdx, tile) => (tile.delay > TILES[maxIdx].delay ? tile.index : maxIdx),
  0,
);

const TONE_CLASS: Record<TileSpec['tone'], string> = {
  base: 'bg-[var(--background)] border-[var(--border)]/30',
  surface: 'bg-[var(--surface-raised)] border-[var(--border)]/45',
  accent: 'bg-[var(--accent)]/15 border-[var(--accent)]/35',
};

export function PixelWipeTransition() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const [prevPath, setPrevPath] = useState(pathname);
  const [wipeState, setWipeState] = useState({ count: 0, active: false });

  if (pathname !== prevPath) {
    setPrevPath(pathname);
    if (!isReduced) {
      setWipeState((prev) => ({ count: prev.count + 1, active: true }));
    } else if (wipeState.active) {
      setWipeState((prev) => ({ ...prev, active: false }));
    }
  }

  if (isReduced || !wipeState.active) {
    return null;
  }

  const activeCount = wipeState.count;

  return (
    <div
      key={activeCount}
      aria-hidden="true"
      className="fixed top-14 md:top-0 right-0 bottom-0 left-0 md:left-[var(--sidebar-width)] z-30 pointer-events-none grid grid-cols-6 grid-rows-10 sm:grid-cols-10 sm:grid-rows-6 overflow-hidden"
    >
      {TILES.map((tile) => {
        const isLast = tile.index === LAST_TILE_INDEX;
        return (
          <motion.div
            key={tile.index}
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 0, scale: 0.72 }}
            transition={{
              duration: TILE_DURATION,
              delay: tile.delay,
              ease: EASE,
            }}
            onAnimationComplete={
              isLast
                ? () =>
                  setWipeState((prev) =>
                    prev.count === activeCount ? { ...prev, active: false } : prev,
                  )
                : undefined
            }
            className={`border-[0.5px] will-change-[transform,opacity] ${TONE_CLASS[tile.tone]}`}
          />
        );
      })}
    </div>
  );
}
