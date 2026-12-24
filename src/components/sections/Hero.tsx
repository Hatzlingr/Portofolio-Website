'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { Code2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';
import { ThemeOrbStage } from '@/components/ThemeOrbStage';
import { CipherText } from '@/components/CipherText';

export function Hero() {
  const { owner } = portfolioData;
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const transition = (delay: number, duration = 0.45) => ({
    duration: isReduced ? 0 : duration,
    delay: isReduced ? 0 : delay,
    ease: [0.16, 1, 0.3, 1] as const,
  });

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="flex-1 flex items-center justify-center pt-24 md:pt-12 pb-16"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Headlines & Intro */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Eyebrow */}
          <motion.p
            initial={isReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition(0.05, 0.4)}
            className="text-xs font-mono text-[var(--accent)]"
          >
            <CipherText text="// Available for projects & collaboration" />
          </motion.p>

          {/* Heading */}
          <div className="flex flex-col gap-2">
            <motion.h1
              id="hero-heading"
              initial={isReduced ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition(0.15)}
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.08]"
            >
              {owner.name}
            </motion.h1>
            <motion.p
              initial={isReduced ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition(0.22)}
              className="text-lg sm:text-xl font-mono text-[var(--accent)]"
            >
              {owner.title}
            </motion.p>
          </div>

          {/* Bio Description */}
          <motion.p
            initial={isReduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={transition(0.28)}
            className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-xl"
          >
            {owner.bio}
          </motion.p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.div
              initial={isReduced ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition(0.35)}
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg text-sm font-medium bg-[var(--accent)] text-[var(--background)] hover:bg-[var(--accent-bright)] transition-[background-color,transform] duration-200 active:scale-[0.98] font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <Code2 className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <span>Explore Projects</span>
              </Link>
            </motion.div>

            <motion.div
              initial={isReduced ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={transition(0.42)}
            >
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-11 rounded-lg text-sm font-medium border border-[var(--border)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[var(--surface)] transition-[color,border-color,background-color,transform] duration-200 active:scale-[0.98] font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                <span>Get In Touch</span>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Dynamic 3D WebGL Theme Reactor (with SVG SSR/fallback) */}
        <motion.div
          initial={isReduced ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: isReduced ? 0 : 0.55,
            delay: isReduced ? 0 : 0.18,
            ease: [0.16, 1, 0.3, 1] as const,
          }}
          className="lg:col-span-5 flex justify-center items-center"
        >
          <ThemeOrbStage size={300} showLabels={false} />
        </motion.div>
      </div>
    </section>
  );
}
