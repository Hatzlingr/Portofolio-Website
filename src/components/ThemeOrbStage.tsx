'use client';

import React, { useSyncExternalStore } from 'react';
import dynamic from 'next/dynamic';
import { useReducedMotion } from 'motion/react';
import { ThemeOrb } from '@/components/ThemeOrb';

interface ThemeOrbStageProps {
  size?: number;
  className?: string;
  showLabels?: boolean;
}

const subscribeNoop = () => () => {};
const getHydratedClient = () => true;
const getHydratedServer = () => false;

const DynamicThemeOrb3D = dynamic(
  () => import('@/components/ThemeOrb3D').then((mod) => mod.ThemeOrb3D),
  {
    ssr: false,
  },
);

export function ThemeOrbStage({
  size = 300,
  className = '',
  showLabels = false,
}: ThemeOrbStageProps) {
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    getHydratedClient,
    getHydratedServer,
  );
  const prefersReducedMotion = useReducedMotion();

  // Render inline SVG orb on SSR and before hydration (preventing reduced-motion
  // hydration mismatches), and skip loading Three.js when reduced motion is enabled.
  if (!isHydrated || prefersReducedMotion) {
    return <ThemeOrb size={size} className={className} showLabels={showLabels} />;
  }

  return (
    <DynamicThemeOrb3D
      size={size}
      className={className}
      showLabels={showLabels}
    />
  );
}
