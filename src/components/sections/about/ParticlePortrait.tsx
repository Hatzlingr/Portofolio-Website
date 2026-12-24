'use client';

import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { useTheme } from '@/context/ThemeContext';

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  tone: 'accent' | 'bright' | 'text' | 'muted';
}

interface ParticlePortraitProps {
  src: string;
  onError?: () => void;
}

export function ParticlePortrait({ src, onError }: ParticlePortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onErrorRef = useRef(onError);
  const { activeTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  const paletteRef = useRef({
    accent: '#00e676',
    bright: '#39ff88',
    text: '#e8f5ec',
    muted: '#91a99a',
  });

  // Refresh particle colors cleanly when the global theme switches
  useEffect(() => {
    const styles = getComputedStyle(document.documentElement);
    paletteRef.current = {
      accent: styles.getPropertyValue('--accent').trim() || '#00e676',
      bright: styles.getPropertyValue('--accent-bright').trim() || '#39ff88',
      text: styles.getPropertyValue('--text-primary').trim() || '#e8f5ec',
      muted: styles.getPropertyValue('--text-muted').trim() || '#91a99a',
    };
  }, [activeTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let isDisposed = false;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    let particles: Particle[] = [];
    let logicalWidth = 360;
    let logicalHeight = 450;

    const img = new window.Image();
    img.crossOrigin = 'anonymous';

    const buildParticles = () => {
      const rect = canvas.getBoundingClientRect();
      logicalWidth = Math.max(240, Math.round(rect.width || 360));
      logicalHeight = Math.max(300, Math.round(rect.height || 450));

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(logicalWidth * dpr);
      canvas.height = Math.round(logicalHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Offscreen pixel sampling (performed once on load, never per frame)
      const sampler = document.createElement('canvas');
      sampler.width = logicalWidth;
      sampler.height = logicalHeight;
      const sCtx = sampler.getContext('2d', { willReadFrequently: true });
      if (!sCtx) return;

      const scale = Math.min(logicalWidth / img.width, logicalHeight / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      const offsetX = (logicalWidth - drawW) / 2;
      const offsetY = logicalHeight - drawH;

      sCtx.drawImage(img, offsetX, offsetY, drawW, drawH);
      const data = sCtx.getImageData(0, 0, logicalWidth, logicalHeight).data;

      // 4px grid increases particle count (~56% denser than 5px) for sharper portrait detail
      const step = 4;
      const nextParticles: Particle[] = [];

      for (let y = 2; y < logicalHeight; y += step) {
        for (let x = 2; x < logicalWidth; x += step) {
          const idx = (y * logicalWidth + x) * 4;
          const alpha = data[idx + 3];
          if (alpha < 28) continue;

          const r = data[idx];
          const g = data[idx + 1];
          const b = data[idx + 2];
          const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;

          let tone: Particle['tone'] = 'muted';
          if (luminance > 0.72) {
            tone = 'bright';
          } else if (luminance > 0.48) {
            tone = 'text';
          } else if (luminance > 0.25) {
            tone = 'accent';
          }

          const radius = Number((0.75 + luminance * 1.15).toFixed(2));
          nextParticles.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            radius,
            alpha: Math.min(0.95, 0.38 + luminance * 0.57),
            tone,
          });
        }
      }

      particles = nextParticles;
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, logicalWidth, logicalHeight);
      const palette = paletteRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!isReduced && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const radiusSq = 58 * 58;
          if (distSq < radiusSq && distSq > 0.01) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / 58) * 3.4;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        if (!isReduced) {
          // Spring back to sampled origin with damping
          p.vx += (p.ox - p.x) * 0.09;
          p.vy += (p.oy - p.y) * 0.09;
          p.vx *= 0.8;
          p.vy *= 0.8;
          p.x += p.vx;
          p.y += p.vy;
        }

        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = palette[p.tone];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      if (isDisposed) return;
      if (isVisible && !document.hidden) {
        drawFrame();
      }
      if (!isReduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    img.onload = () => {
      if (isDisposed) return;
      buildParticles();
      drawFrame();
      if (!isReduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    img.onerror = () => {
      if (!isDisposed) onErrorRef.current?.();
    };

    img.src = src;

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      observer.disconnect();
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [src, isReduced]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Interactive particle portrait of Amirul Nur Cahyo"
      className="relative z-10 w-full h-full block cursor-crosshair"
    />
  );
}
