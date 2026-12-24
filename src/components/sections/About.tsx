'use client';

import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GraduationCap, MapPin, Cpu } from 'lucide-react';
import { portfolioData, type AboutHighlight } from '@/data/portfolio';
import { PortraitFrame } from './about/PortraitFrame';
import { CipherText } from '@/components/CipherText';

const EASE = [0.16, 1, 0.3, 1] as const;

function createEnterProps(isReduced: boolean, delay = 0, y = 20) {
  if (isReduced) {
    return { initial: false };
  }
  return {
    initial: { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: EASE },
  };
}

function createRevealProps(isReduced: boolean, delay = 0, y = 20) {
  if (isReduced) {
    return { initial: false };
  }
  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.45, delay, ease: EASE },
  };
}

function createScaleEnterProps(isReduced: boolean, delay = 0.14) {
  if (isReduced) {
    return { initial: false };
  }
  return {
    initial: { opacity: 0, scale: 0.96 },
    animate: { opacity: 1, scale: 1 },
    transition: { duration: 0.55, delay, ease: EASE },
  };
}

function getHighlightIcon(iconType: AboutHighlight['icon']) {
  switch (iconType) {
    case 'education':
      return GraduationCap;
    case 'focus':
      return Cpu;
    case 'location':
      return MapPin;
    default:
      return Cpu;
  }
}

export function About() {
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);
  const { aboutHighlights } = portfolioData;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="pt-24 md:pt-16 pb-20 overflow-hidden"
    >
      <div className="flex flex-col gap-12">
        {/* Section Header */}
        <motion.div
          {...createEnterProps(isReduced, 0, 20)}
          className="flex flex-col gap-2"
        >
          <span className="text-xs font-mono text-[var(--accent)]">
            <CipherText text="// 01 · Biography" />
          </span>
          <h1
            id="about-heading"
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-pretty"
          >
            About Me
          </h1>
          <p className="text-sm text-[var(--text-muted)] max-w-xl">
            A bit about my background and what I enjoy working on.
          </p>
        </motion.div>

        {/* Narrative & Portrait */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Biography Narrative */}
          <motion.div
            {...createEnterProps(isReduced, 0.08, 22)}
            className="lg:col-span-7 flex flex-col gap-5 text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-2xl"
          >
            <p>
              I&apos;m an Informatics Engineering student at{' '}
              <span className="text-[var(--text-primary)] font-medium">
                Universitas Sriwijaya
              </span>
              . I like figuring out how software works under the hood, across web apps, machine learning, cybersecurity, and game development.
            </p>
            <p>
              I prefer building things that are{' '}
              <span className="text-[var(--accent)] font-medium">
                clean and straightforward
              </span>
              . Clear structure and reliable code matter more to me than extra clutter.
            </p>
            <p>
              Most of what I know comes from building things myself: full-stack web apps, CTF challenges, and games in Godot.
            </p>
          </motion.div>

          {/* Portrait Area */}
          <motion.div
            {...createScaleEnterProps(isReduced, 0.14)}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <PortraitFrame />
          </motion.div>
        </div>

        {/* Information Cards */}
        <div className="pt-8 border-t border-[var(--border)]/40">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutHighlights.map((item, index) => {
              const Icon = getHighlightIcon(item.icon);
              return (
                <motion.div
                  key={item.id}
                  {...createRevealProps(isReduced, index * 0.1, 20)}
                  whileHover={isReduced ? {} : { y: -3 }}
                  className="group relative flex flex-col justify-between p-6 rounded-2xl border border-[var(--border)]/70 bg-[var(--surface)]/50 backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.3),inset_0_1px_0_0_rgba(255,255,255,0.04)] hover:border-[var(--accent)]/40 hover:bg-[var(--surface-raised)]/60 transition-[border-color,background-color,transform] duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-[var(--surface-hover)] border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] group-hover:text-[var(--accent)] group-hover:border-[var(--accent)]/40 shrink-0 transition-colors duration-200">
                      <Icon className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <div className="flex flex-col gap-1 min-w-0">
                      <span className="text-xs font-mono text-[var(--text-muted)]">
                        {item.category}
                      </span>
                      <h2 className="text-base font-medium text-[var(--text-primary)]">
                        {item.title}
                      </h2>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed mt-1">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
