'use client';

import React from 'react';
import { usePathname } from 'next/navigation';

type RouteMood = 'home' | 'about' | 'projects' | 'skills' | 'experiences' | 'contact';

function resolveRouteMood(pathname: string): RouteMood {
  if (pathname === '/') return 'home';
  if (pathname.startsWith('/about')) return 'about';
  if (pathname.startsWith('/projects')) return 'projects';
  if (pathname.startsWith('/skills')) return 'skills';
  if (pathname.startsWith('/experiences')) return 'experiences';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'home';
}

const ATMOSPHERE_GRADIENT: Record<RouteMood, string> = {
  home: 'radial-gradient(620px circle at 72% 48%, rgb(var(--accent-rgb) / 0.09), transparent 68%)',
  about: 'radial-gradient(560px circle at 80% 30%, rgb(var(--accent-rgb) / 0.08), transparent 68%)',
  projects: 'radial-gradient(760px ellipse at 50% 0%, rgb(var(--accent-rgb) / 0.085), transparent 62%)',
  skills:
    'radial-gradient(520px circle at 16% 18%, rgb(var(--accent-rgb) / 0.075), transparent 65%), radial-gradient(460px circle at 88% 76%, rgb(var(--accent-rgb) / 0.05), transparent 68%)',
  experiences:
    'radial-gradient(420px 640px ellipse at 16% 42%, rgb(var(--accent-rgb) / 0.075), transparent 70%)',
  contact: 'radial-gradient(640px ellipse at 50% 16%, rgb(var(--accent-rgb) / 0.08), transparent 66%)',
};

const SHOW_GRID_MOODS = new Set<RouteMood>(['projects', 'skills']);

export function RouteAtmosphere() {
  const pathname = usePathname();
  const mood = resolveRouteMood(pathname);
  const showGrid = SHOW_GRID_MOODS.has(mood);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 md:left-[var(--sidebar-width)] z-0 overflow-hidden"
    >
      {/* Per-route ambient light horizon */}
      <div
        className="absolute inset-0"
        style={{ background: ATMOSPHERE_GRADIENT[mood] }}
      />

      {/* Subtle architectural coordinate grid for technical catalog routes */}
      <div
        className={`absolute inset-x-0 top-0 h-[420px] motion-safe:transition-opacity duration-500 ${
          showGrid ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          backgroundImage:
            'linear-gradient(to right, rgb(var(--accent-rgb) / 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgb(var(--accent-rgb) / 0.045) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,0.9) 0%, transparent 100%)',
        }}
      />

      {/* Quiet vertical axis cue on Experiences */}
      <div
        className={`absolute top-0 bottom-0 left-[14%] w-px motion-safe:transition-opacity duration-500 ${
          mood === 'experiences' ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          background:
            'linear-gradient(to bottom, transparent 0%, rgb(var(--accent-rgb) / 0.14) 30%, rgb(var(--accent-rgb) / 0.06) 75%, transparent 100%)',
        }}
      />
    </div>
  );
}
