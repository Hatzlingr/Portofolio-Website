'use client';

import React, { useId, useRef, useState } from 'react';
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'motion/react';
import { useTheme } from '@/context/ThemeContext';

interface ThemeOrbProps {
  size?: number;
  className?: string;
  showLabels?: boolean;
}

const EASE = [0.16, 1, 0.3, 1] as const;

// Rounded to 2 decimal places so SSR (Node.js) and browser trig output match identically.
const OUTER_TICKS = Array.from({ length: 12 }, (_, i) => {
  const angle = (i * 30 * Math.PI) / 180;
  return {
    x1: Number((100 + 80 * Math.cos(angle)).toFixed(2)),
    y1: Number((100 + 80 * Math.sin(angle)).toFixed(2)),
    x2: Number((100 + 84 * Math.cos(angle)).toFixed(2)),
    y2: Number((100 + 84 * Math.sin(angle)).toFixed(2)),
    isCardinal: i % 3 === 0,
  };
});

export function ThemeOrb({ size = 260, className = '', showLabels = true }: ThemeOrbProps) {
  const { activeTheme, persistentTheme, toggleTheme, startHoverPreview, endHoverPreview } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const isReduced = Boolean(shouldReduceMotion);

  const uid = useId().replace(/:/g, '');
  const coreGradientId = `reactorCoreGradient-${uid}`;
  const subtleGlowId = `subtleGlow-${uid}`;

  const [isHovered, setIsHovered] = useState(false);
  const [flipCount, setFlipCount] = useState(0);

  // Ambient light spill derived from the active theme token (docs/design.md §6, layer 2)
  const lightSpillInner = 'rgb(var(--accent-rgb) / 0.45)';
  const lightSpillOuter = 'rgb(var(--accent-rgb) / 0.28)';

  // Motion values for continuous multi-layer ring rotation
  const angle1 = useMotionValue(0);
  const angle2 = useMotionValue(0);
  const angle3 = useMotionValue(0);
  const angle4 = useMotionValue(0);

  const speedRef = useRef([360 / 70, 360 / 50, 360 / 36, 360 / 70]);

  // Continuous frame loop with smooth acceleration/deceleration without resetting rotation angles.
  // Idle periods follow docs/design.md §6: 70s, 50s, 36s. Hover: 18s, 14s, 10s.
  const IDLE = [360 / 70, 360 / 50, 360 / 36, 360 / 70] as const;
  const HOVER = [360 / 18, 360 / 14, 360 / 10, 360 / 10] as const;
  const ringSpeed = isHovered ? HOVER : IDLE;
  const SPEED_RAMP = 0.008;

  useAnimationFrame((_, delta) => {
    if (isReduced) return;

    const safeDelta = Math.min(delta, 64);
    const { current: speeds } = speedRef;

    for (let i = 0; i < speeds.length; i++) {
      speeds[i] += (ringSpeed[i] - speeds[i]) * Math.min(1, safeDelta * SPEED_RAMP);
    }

    const deltaSec = safeDelta / 1000;
    angle1.set((angle1.get() + speeds[0] * deltaSec) % 360);
    angle2.set((angle2.get() - speeds[1] * deltaSec) % 360);
    angle3.set((angle3.get() + speeds[2] * deltaSec) % 360);
    angle4.set((angle4.get() - speeds[3] * deltaSec) % 360);
  });

  const handlePointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    setIsHovered(true);
    startHoverPreview();
  };

  const handlePointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType === 'touch') return;
    setIsHovered(false);
    endHoverPreview();
  };

  const handleFocus = (e: React.FocusEvent<HTMLButtonElement>) => {
    try {
      if (!e.currentTarget.matches(':focus-visible')) return;
    } catch {
      return;
    }
    setIsHovered(true);
    startHoverPreview();
  };

  const handleBlur = () => {
    if (!isHovered) return;
    setIsHovered(false);
    endHoverPreview();
  };

  const handleClick = () => {
    toggleTheme();
    setFlipCount((prev) => prev + 1);
  };

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      {/* Interactive Reactor Button */}
      <button
        type="button"
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label={`Current visual theme: ${persistentTheme}. Click to activate ${persistentTheme === 'emerald' ? 'Yellow' : 'Emerald'} theme.`}
        className="group relative flex items-center justify-center p-2 rounded-full cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] transition-[transform] duration-200 active:scale-[0.98]"
        style={{ width: size, height: size }}
      >
        {/* Layer 1: Ambient radial light spill (pure gradient, zero CSS blur filter cost) */}
        <div
          className={`absolute -inset-10 sm:-inset-14 rounded-full pointer-events-none transition-[opacity,transform] duration-300 ${
            isHovered ? 'opacity-90 scale-110' : 'opacity-45 scale-100'
          }`}
          style={{
            background: `radial-gradient(circle, ${lightSpillInner} 0%, ${lightSpillOuter} 38%, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        {/* Layer 2: Outer Motion wrapper for smooth hover scaling (1.06 - 1.10) */}
        <motion.div
          animate={{
            scale: isHovered && !isReduced ? 1.08 : 1,
          }}
          transition={{
            duration: isReduced ? 0 : 0.3,
            ease: EASE,
          }}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* Layer 3: Inner activation container for 3D flip */}
          <motion.div
            animate={{
              rotateY: flipCount * 180,
            }}
            transition={{
              duration: isReduced ? 0 : 0.6,
              ease: EASE,
            }}
            style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
            className="w-full h-full"
          >
            {/* Dynamic Vector SVG Reactor */}
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full relative z-10 transition-colors duration-[var(--theme-transition-duration)]"
              aria-hidden="true"
            >
              <defs>
                {/* Core Radial Glow */}
                <radialGradient id={coreGradientId} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--accent-bright)" stopOpacity="0.92" />
                  <stop offset="45%" stopColor="var(--accent)" stopOpacity="0.55" />
                  <stop offset="75%" stopColor="var(--accent)" stopOpacity="0.15" />
                  <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                </radialGradient>

                {/* Subtle filter for outer ring halo */}
                <filter id={subtleGlowId} x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* 1. Outermost Static Calibration Ring */}
              <circle
                cx="100"
                cy="100"
                r="94"
                fill="none"
                stroke="var(--border)"
                strokeWidth="0.8"
                strokeDasharray="2 6"
                className="transition-colors duration-[var(--theme-transition-duration)]"
              />

              {/* Layer 4A: Outer Segmented Arc 1 (Continuous Clockwise Rotation) */}
              <motion.g style={{ rotate: angle1, transformOrigin: '100px 100px' }}>
                <circle
                  cx="100"
                  cy="100"
                  r="87"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="1.2"
                  strokeDasharray="24 38 8 20 50 16"
                  strokeLinecap="round"
                  filter={`url(#${subtleGlowId})`}
                  opacity={isHovered ? 0.95 : 0.75}
                  className="transition-colors duration-[var(--theme-transition-duration)]"
                />
              </motion.g>

              {/* 3. Outer Radial Tick Notches (Every 30 degrees) */}
              <g className="transition-colors duration-[var(--theme-transition-duration)]" opacity={isHovered ? 0.8 : 0.5}>
                {OUTER_TICKS.map((tick, i) => (
                  <line
                    key={i}
                    x1={tick.x1}
                    y1={tick.y1}
                    x2={tick.x2}
                    y2={tick.y2}
                    stroke={tick.isCardinal ? 'var(--accent)' : 'var(--border)'}
                    strokeWidth={tick.isCardinal ? 1.5 : 0.75}
                  />
                ))}
              </g>

              {/* Layer 4B: Middle Arc Segment (Continuous Counter-Clockwise Rotation) */}
              <motion.g style={{ rotate: angle2, transformOrigin: '100px 100px' }}>
                <circle
                  cx="100"
                  cy="100"
                  r="72"
                  fill="none"
                  stroke="var(--accent-bright)"
                  strokeWidth="1.2"
                  strokeDasharray="40 24 16 28 8 36"
                  strokeLinecap="round"
                  opacity={isHovered ? 1 : 0.85}
                  className="transition-colors duration-[var(--theme-transition-duration)]"
                />
              </motion.g>

              {/* 5. Inner Track Circle */}
              <circle
                cx="100"
                cy="100"
                r="58"
                fill="none"
                stroke="var(--border)"
                strokeWidth="0.9"
                className="transition-colors duration-[var(--theme-transition-duration)]"
              />

              {/* Layer 4C: Precision Diamond Aperture Rotator (Continuous Clockwise Rotation) */}
              <motion.g style={{ rotate: angle3, transformOrigin: '100px 100px' }}>
                <polygon
                  points="100,56 144,100 100,144 56,100"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="0.8"
                  strokeDasharray="4 6"
                  opacity={isHovered ? 0.9 : 0.6}
                  className="transition-colors duration-[var(--theme-transition-duration)]"
                />
              </motion.g>

              {/* 7. Inner Core Background Housing */}
              <circle
                cx="100"
                cy="100"
                r="44"
                fill="var(--surface)"
                stroke="var(--border)"
                strokeWidth="1.2"
                className="transition-colors duration-[var(--theme-transition-duration)]"
              />

              {/* Layer 5: Pulsing Radial Energy Core with Elevated Pulse on Hover */}
              <motion.circle
                cx="100"
                cy="100"
                r="38"
                fill={`url(#${coreGradientId})`}
                animate={
                  isReduced
                    ? { scale: 1, opacity: 0.85 }
                    : {
                        scale: isHovered ? [0.96, 1.12, 0.96] : [0.94, 1.06, 0.94],
                        opacity: isHovered ? [0.85, 1, 0.85] : [0.75, 0.95, 0.75],
                      }
                }
                transition={{
                  repeat: Infinity,
                  duration: isHovered ? 2.0 : 3.0,
                  ease: 'easeInOut',
                }}
                style={{ originX: '100px', originY: '100px' }}
              />

              {/* Layer 4D: Core Cardinal Reticle (Continuous Counter-Clockwise Rotation) */}
              <motion.g style={{ rotate: angle4, transformOrigin: '100px 100px' }}>
                <line
                  x1="100"
                  y1="72"
                  x2="100"
                  y2="84"
                  stroke="var(--accent-bright)"
                  strokeWidth="1.2"
                  opacity={isHovered ? 1 : 0.8}
                />
                <line
                  x1="100"
                  y1="116"
                  x2="100"
                  y2="128"
                  stroke="var(--accent-bright)"
                  strokeWidth="1.2"
                  opacity={isHovered ? 1 : 0.8}
                />
                <line
                  x1="72"
                  y1="100"
                  x2="84"
                  y2="100"
                  stroke="var(--accent-bright)"
                  strokeWidth="1.2"
                  opacity={isHovered ? 1 : 0.8}
                />
                <line
                  x1="116"
                  y1="100"
                  x2="128"
                  y2="100"
                  stroke="var(--accent-bright)"
                  strokeWidth="1.2"
                  opacity={isHovered ? 1 : 0.8}
                />
              </motion.g>

              {/* Center Micro Core Dot */}
              <circle
                cx="100"
                cy="100"
                r={isHovered ? 3.6 : 3}
                fill="var(--accent-bright)"
                className="transition-[r] duration-200"
              />
            </svg>
          </motion.div>
        </motion.div>
      </button>

      {/* Interactive Helper Label */}
      {showLabels && (
        <div className="mt-4 flex flex-col items-center text-center">
          <div className="flex items-center gap-2 px-3 py-1 rounded-lg text-xs font-mono border border-[var(--border)] bg-[var(--surface)] text-[var(--accent)] transition-colors duration-300">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: 'var(--accent)' }}
              aria-hidden="true"
            />
            <span>Theme: {activeTheme === 'emerald' ? 'Emerald' : 'Yellow'}</span>
          </div>
        </div>
      )}
    </div>
  );
}
