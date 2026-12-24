'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Layers } from 'lucide-react';
import type { ProjectLayer } from '@/data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

interface ProjectExplodedStackProps {
  layers: ProjectLayer[];
}

export function ProjectExplodedStack({ layers }: ProjectExplodedStackProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  const [isExploded, setIsExploded] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (layers.length === 0) return null;

  const activeLayer = layers[selectedIndex] ?? layers[0];
  const stageHeight = layers.length * 60 + 28;

  return (
    <motion.section
      aria-labelledby="system-layers-heading"
      initial={isReduced ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: isReduced ? 0 : 0.45, delay: isReduced ? 0 : 0.2, ease: EASE }}
      className="flex flex-col gap-4"
    >
      {/* Section Header & Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[var(--accent)]">
          <Layers className="w-4 h-4 text-[var(--text-muted)] shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <h2 id="system-layers-heading">System Layers</h2>
        </div>

        <button
          type="button"
          onClick={() => setIsExploded((prev) => !prev)}
          aria-pressed={isExploded}
          className={`inline-flex items-center gap-2 min-h-10 px-3 py-2 rounded-lg text-xs font-mono border transition-[border-color,background-color,color,transform] duration-200 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
            isExploded
              ? 'border-[var(--accent)] bg-[var(--surface)] text-[var(--accent)]'
              : 'border-[var(--border)] bg-[var(--surface)]/70 text-[var(--text-muted)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
          }`}
        >
          <span>{isExploded ? 'Collapse stack' : 'Explode stack'}</span>
        </button>
      </div>

      {/* 2-Column Exploded Stage + Inspector */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Left: Isometric Exploded Stack */}
        <div
          className="md:col-span-6 relative rounded-2xl border border-[var(--border)]/60 bg-[var(--background)]/70 px-4 overflow-hidden select-none"
          style={{ height: stageHeight, perspective: 1000 }}
        >
          {/* Subtle vertical spine connecting the layers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-6 bottom-6 w-px bg-[var(--border)]/60"
          />

          <div
            className="relative w-full h-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {layers.map((layer, idx) => {
              const isSelected = idx === selectedIndex;
              const yOffset = isExploded ? idx * 60 + 12 : idx * 18 + Math.max(24, (stageHeight - 110) / 2);
              const rotateX = isReduced ? 0 : isExploded ? 26 : 38;
              const rotateZ = isReduced ? 0 : isExploded ? -7 : -11;
              const scale = isSelected ? 1.02 : 1;

              return (
                <motion.button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  aria-label={`Inspect layer ${idx + 1}: ${layer.name}`}
                  initial={false}
                  animate={{
                    y: yOffset,
                    rotateX,
                    rotateZ,
                    scale,
                  }}
                  whileHover={
                    isReduced
                      ? undefined
                      : {
                          y: yOffset - 3,
                        }
                  }
                  transition={{
                    duration: isReduced ? 0 : 0.42,
                    ease: EASE,
                  }}
                  style={{
                    zIndex: layers.length - idx + (isSelected ? 10 : 0),
                    transformStyle: 'preserve-3d',
                  }}
                  className={`absolute left-3 right-3 top-0 h-14 px-4 rounded-xl border backdrop-blur-md flex items-center justify-between gap-3 text-left transition-[border-color,background-color,box-shadow] duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--surface-raised)]/90 shadow-[0_12px_28px_rgba(0,0,0,0.48),inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                      : 'border-[var(--border)]/70 bg-[var(--surface)]/75 shadow-[0_8px_20px_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.05)] hover:border-[var(--accent)]/50'
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <span
                      className={`text-xs font-mono shrink-0 ${
                        isSelected ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {layer.name}
                    </span>
                  </span>

                  <span className="text-xs font-mono text-[var(--text-muted)] shrink-0">
                    {layer.stack[0]}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Active Layer Inspector */}
        <div className="md:col-span-6 flex flex-col justify-between gap-5 p-6 rounded-2xl border border-[var(--border)]/60 bg-[var(--surface)]/55 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.36),inset_0_1px_0_0_rgba(255,255,255,0.06)]">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-mono text-[var(--accent)]">
                Layer {String(selectedIndex + 1).padStart(2, '0')} / {String(layers.length).padStart(2, '0')}
              </span>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {isExploded ? 'Exploded' : 'Stacked'}
              </span>
            </div>

            <h3 className="text-lg font-medium text-[var(--text-primary)]">
              {activeLayer.name}
            </h3>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {activeLayer.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-2" aria-label="Layer technologies">
            {activeLayer.stack.map((item) => (
              <span
                key={item}
                className="px-2 py-1 rounded-md text-xs font-mono border border-[var(--border)] bg-[var(--background)]/75 text-[var(--text-primary)]"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Quick Layer Step Selector */}
          <div
            className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--border-subtle)]"
            role="group"
            aria-label="Select system layer"
          >
            {layers.map((layer, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  aria-pressed={isSelected}
                  className={`px-3 py-2 min-h-10 rounded-lg text-xs font-mono border transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring ${
                    isSelected
                      ? 'border-[var(--accent)] bg-[var(--surface-raised)] text-[var(--accent)]'
                      : 'border-[var(--border)] bg-[var(--background)]/60 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:border-[var(--accent)]/50'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </motion.section>
  );
}
