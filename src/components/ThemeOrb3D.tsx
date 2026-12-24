'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, useReducedMotion } from 'motion/react';
import { useTheme, type Theme } from '@/context/ThemeContext';
import { ThemeOrb } from '@/components/ThemeOrb';

interface ThemeOrb3DProps {
  size?: number;
  className?: string;
  showLabels?: boolean;
}

interface OrbPalette {
  accent: number;
  bright: number;
  metal: number;
  rim: number;
}

const PALETTES: Record<Theme, OrbPalette> = {
  emerald: {
    accent: 0x00e676,
    bright: 0x39ff88,
    metal: 0x0f2419,
    rim: 0x1b5237,
  },
  yellow: {
    accent: 0xffc400,
    bright: 0xffe45c,
    metal: 0x261e09,
    rim: 0x5c4610,
  },
};

const EASE = [0.16, 1, 0.3, 1] as const;

export function ThemeOrb3D({
  size = 300,
  className = '',
  showLabels = false,
}: ThemeOrb3DProps) {
  const { activeTheme, persistentTheme, toggleTheme, startHoverPreview, endHoverPreview } = useTheme();
  const shouldReduceMotion = useReducedMotion();
  const isReduced = Boolean(shouldReduceMotion);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const endHoverPreviewRef = useRef(endHoverPreview);
  const [isHovered, setIsHovered] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  // Refs shared with the requestAnimationFrame loop (zero React re-renders per frame)
  const hoveredRef = useRef(false);
  const flipTargetRef = useRef(0);
  const pointerTiltRef = useRef({ x: 0, y: 0 });
  const targetThemeRef = useRef<Theme>(activeTheme);

  useEffect(() => {
    endHoverPreviewRef.current = endHoverPreview;
  }, [endHoverPreview]);

  useEffect(() => {
    return () => {
      endHoverPreviewRef.current();
    };
  }, []);

  useEffect(() => {
    targetThemeRef.current = activeTheme;
  }, [activeTheme]);

  useEffect(() => {
    hoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    if (isReduced || webglUnavailable) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      queueMicrotask(() => setWebglUnavailable(true));
      return;
    }

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, isCoarsePointer ? 1.5 : 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(size, size, false);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 6.2);

    const initialPalette = PALETTES[targetThemeRef.current];
    const currentAccent = new THREE.Color(initialPalette.accent);
    const currentBright = new THREE.Color(initialPalette.bright);
    const currentMetal = new THREE.Color(initialPalette.metal);
    const currentRim = new THREE.Color(initialPalette.rim);

    const targetAccent = new THREE.Color();
    const targetBright = new THREE.Color();
    const targetMetal = new THREE.Color();
    const targetRim = new THREE.Color();

    // Lighting rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const coreLight = new THREE.PointLight(currentAccent, 4.2, 12, 1.5);
    coreLight.position.set(0, 0, 0.6);
    scene.add(coreLight);

    const rimLight = new THREE.PointLight(currentBright, 2.2, 10, 1.6);
    rimLight.position.set(-3.2, -2.2, 3.2);
    scene.add(rimLight);

    // Reusable Materials
    const metalMaterial = new THREE.MeshStandardMaterial({
      color: currentMetal.clone(),
      metalness: 0.86,
      roughness: 0.24,
      emissive: currentRim.clone(),
      emissiveIntensity: 0.28,
    });

    const accentMetalMaterial = new THREE.MeshStandardMaterial({
      color: currentRim.clone(),
      metalness: 0.82,
      roughness: 0.2,
      emissive: currentAccent.clone(),
      emissiveIntensity: 0.72,
    });

    const arcMaterial = new THREE.MeshStandardMaterial({
      color: currentBright.clone(),
      metalness: 0.4,
      roughness: 0.15,
      emissive: currentAccent.clone(),
      emissiveIntensity: 1.55,
    });

    const coreMaterial = new THREE.MeshStandardMaterial({
      color: currentBright.clone(),
      metalness: 0.25,
      roughness: 0.15,
      emissive: currentAccent.clone(),
      emissiveIntensity: 1.4,
    });

    const shellMaterial = new THREE.MeshStandardMaterial({
      color: currentAccent.clone(),
      metalness: 0.25,
      roughness: 0.12,
      transparent: true,
      opacity: 0.18,
      depthWrite: false,
    });

    const apertureLineMaterial = new THREE.LineBasicMaterial({
      color: currentAccent.clone(),
      transparent: true,
      opacity: 0.65,
    });

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Outer Static Calibration Ring + 24 Precision Tick Notches (Instanced for 2 draw calls instead of 24)
    const outerCalibrationGroup = new THREE.Group();
    const calibrationRingGeo = new THREE.TorusGeometry(1.78, 0.02, 10, 64);
    const calibrationRing = new THREE.Mesh(calibrationRingGeo, metalMaterial);
    outerCalibrationGroup.add(calibrationRing);

    const tickGeo = new THREE.BoxGeometry(0.018, 0.085, 0.018);
    const cardinalTickGeo = new THREE.BoxGeometry(0.026, 0.145, 0.026);
    const minorTicks = new THREE.InstancedMesh(tickGeo, metalMaterial, 20);
    const cardinalTicks = new THREE.InstancedMesh(cardinalTickGeo, accentMetalMaterial, 4);
    const dummy = new THREE.Object3D();
    let minorIdx = 0;
    let cardinalIdx = 0;

    for (let i = 0; i < 24; i++) {
      const theta = (i / 24) * Math.PI * 2;
      const isCardinal = i % 6 === 0;
      const r = 1.66;
      dummy.position.set(Math.cos(theta) * r, Math.sin(theta) * r, 0);
      dummy.rotation.set(0, 0, theta - Math.PI / 2);
      dummy.updateMatrix();
      if (isCardinal) {
        cardinalTicks.setMatrixAt(cardinalIdx++, dummy.matrix);
      } else {
        minorTicks.setMatrixAt(minorIdx++, dummy.matrix);
      }
    }
    minorTicks.instanceMatrix.needsUpdate = true;
    cardinalTicks.instanceMatrix.needsUpdate = true;
    outerCalibrationGroup.add(minorTicks, cardinalTicks);
    rootGroup.add(outerCalibrationGroup);

    // 2. Primary Gimbal Ring (Outer metallic gimbal + opposing energy arcs)
    const gimbal1 = new THREE.Group();
    const gimbal1Geo = new THREE.TorusGeometry(1.5, 0.044, 12, 64);
    gimbal1.add(new THREE.Mesh(gimbal1Geo, metalMaterial));

    const arc1Geo = new THREE.TorusGeometry(1.5, 0.017, 10, 32, Math.PI * 0.48);
    const arc1A = new THREE.Mesh(arc1Geo, arcMaterial);
    arc1A.position.z = 0.048;
    const arc1B = new THREE.Mesh(arc1Geo, arcMaterial);
    arc1B.rotation.z = Math.PI;
    arc1B.position.z = -0.048;
    gimbal1.add(arc1A, arc1B);
    gimbal1.rotation.set(0.32, 0.24, 0);
    rootGroup.add(gimbal1);

    // 3. Secondary Counter-Rotating Gimbal Ring
    const gimbal2 = new THREE.Group();
    const gimbal2Geo = new THREE.TorusGeometry(1.22, 0.032, 12, 56);
    gimbal2.add(new THREE.Mesh(gimbal2Geo, accentMetalMaterial));

    const arc2Geo = new THREE.TorusGeometry(1.22, 0.014, 8, 24, Math.PI * 0.34);
    for (let i = 0; i < 3; i++) {
      const seg = new THREE.Mesh(arc2Geo, arcMaterial);
      seg.rotation.z = (i * Math.PI * 2) / 3;
      seg.position.z = i % 2 === 0 ? 0.036 : -0.036;
      gimbal2.add(seg);
    }
    gimbal2.rotation.set(-0.48, 0.38, 0.2);
    rootGroup.add(gimbal2);

    // 4. Inner Precision Aperture (Octahedral Wireframe + Stabilizer Ring)
    const gimbal3 = new THREE.Group();
    const stabilizerGeo = new THREE.TorusGeometry(0.92, 0.016, 10, 48);
    gimbal3.add(new THREE.Mesh(stabilizerGeo, metalMaterial));

    const octaGeo = new THREE.OctahedronGeometry(0.84, 0);
    const octaEdgesGeo = new THREE.EdgesGeometry(octaGeo);
    octaGeo.dispose();
    const apertureWire = new THREE.LineSegments(octaEdgesGeo, apertureLineMaterial);
    gimbal3.add(apertureWire);
    rootGroup.add(gimbal3);

    // 5. Volumetric Energy Core & Translucent Containment Shell
    const coreGeo = new THREE.IcosahedronGeometry(0.42, 2);
    const coreMesh = new THREE.Mesh(coreGeo, coreMaterial);
    rootGroup.add(coreMesh);

    const shellGeo = new THREE.SphereGeometry(0.58, 20, 16);
    const shellMesh = new THREE.Mesh(shellGeo, shellMaterial);
    rootGroup.add(shellMesh);

    // Context loss handler -> graceful SVG fallback
    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);

    // Pause requestAnimationFrame completely when offscreen or tab is hidden
    let isVisible = true;
    let rafId: number | null = null;
    let lastTime = performance.now();
    let elapsed = 0;
    let speedFactor = 1;
    let currentFlipY = flipTargetRef.current;
    let tiltX = 0;
    let tiltY = 0;

    const animate = (now: number) => {
      if (!isVisible || document.hidden) {
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(animate);

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      const hovered = hoveredRef.current;

      // Smooth theme color interpolation
      const palette = PALETTES[targetThemeRef.current];
      targetAccent.setHex(palette.accent);
      targetBright.setHex(palette.bright);
      targetMetal.setHex(palette.metal);
      targetRim.setHex(palette.rim);

      const colorLerp = Math.min(1, dt * 8.5);
      currentAccent.lerp(targetAccent, colorLerp);
      currentBright.lerp(targetBright, colorLerp);
      currentMetal.lerp(targetMetal, colorLerp);
      currentRim.lerp(targetRim, colorLerp);

      metalMaterial.color.copy(currentMetal);
      metalMaterial.emissive.copy(currentRim);
      accentMetalMaterial.color.copy(currentRim);
      accentMetalMaterial.emissive.copy(currentAccent);
      arcMaterial.color.copy(currentBright);
      arcMaterial.emissive.copy(currentAccent);
      coreMaterial.color.copy(currentBright);
      coreMaterial.emissive.copy(currentAccent);
      shellMaterial.color.copy(currentAccent);
      apertureLineMaterial.color.copy(currentAccent);
      coreLight.color.copy(currentAccent);
      rimLight.color.copy(currentBright);

      // Smooth speed ramp (idle -> hover) without angle resets
      const targetSpeed = hovered ? 3.2 : 1.0;
      speedFactor += (targetSpeed - speedFactor) * Math.min(1, dt * 6.5);

      // Multi-axis Precision Gyroscope rotations
      outerCalibrationGroup.rotation.z -= dt * 0.08 * speedFactor;
      gimbal1.rotation.x += dt * 0.26 * speedFactor;
      gimbal1.rotation.y += dt * 0.18 * speedFactor;
      gimbal2.rotation.y -= dt * 0.34 * speedFactor;
      gimbal2.rotation.z += dt * 0.22 * speedFactor;
      gimbal3.rotation.x -= dt * 0.2 * speedFactor;
      gimbal3.rotation.z -= dt * 0.42 * speedFactor;

      // Core breathing & intensity boost on hover
      const pulseFreq = hovered ? 3.2 : 2.1;
      const pulse = Math.sin(elapsed * pulseFreq);
      const coreScale = (hovered ? 1.04 : 1.0) + pulse * (hovered ? 0.065 : 0.045);
      coreMesh.scale.setScalar(coreScale);
      shellMesh.scale.setScalar(1 + pulse * 0.025);
      coreMaterial.emissiveIntensity = (hovered ? 1.75 : 1.35) + pulse * 0.2;
      coreLight.intensity = (hovered ? 5.6 : 4.0) + pulse * 0.45;

      // Pointer tilt + activation 180-degree Y-axis flip
      const targetTiltX = hovered ? pointerTiltRef.current.y * 0.22 : 0;
      const targetTiltY = hovered ? pointerTiltRef.current.x * 0.22 : 0;
      tiltX += (targetTiltX - tiltX) * Math.min(1, dt * 7);
      tiltY += (targetTiltY - tiltY) * Math.min(1, dt * 7);
      currentFlipY += (flipTargetRef.current - currentFlipY) * Math.min(1, dt * 8.5);

      rootGroup.rotation.x = tiltX;
      rootGroup.rotation.y = currentFlipY + tiltY;

      renderer.render(scene, camera);
    };

    const syncLoopState = () => {
      if (isVisible && !document.hidden) {
        if (rafId === null) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(animate);
        }
      } else if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = Boolean(entry?.isIntersecting);
        syncLoopState();
      },
      { threshold: 0.05 },
    );
    observer.observe(canvas);
    document.addEventListener('visibilitychange', syncLoopState);

    syncLoopState();

    return () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncLoopState);
      canvas.removeEventListener('webglcontextlost', handleContextLost);

      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();

      scene.traverse((obj) => {
        if (obj instanceof THREE.InstancedMesh) {
          obj.dispose();
        }
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments) {
          geometries.add(obj.geometry);
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => materials.add(m));
          } else {
            materials.add(obj.material);
          }
        }
      });

      geometries.forEach((geo) => geo.dispose());
      materials.forEach((mat) => mat.dispose());
      renderer.dispose();
    };
  }, [isReduced, size, webglUnavailable]);

  // Automatic fallback to inline SVG orb when reduced motion is enabled or WebGL fails
  if (isReduced || webglUnavailable) {
    return <ThemeOrb size={size} className={className} showLabels={showLabels} />;
  }

  const handlePointerEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    setIsHovered(true);
    startHoverPreview();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerTiltRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === 'touch') return;
    setIsHovered(false);
    pointerTiltRef.current = { x: 0, y: 0 };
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
    pointerTiltRef.current = { x: 0, y: 0 };
    endHoverPreview();
  };

  const handleClick = () => {
    toggleTheme();
    flipTargetRef.current += Math.PI;
  };

  const lightSpillInner = 'rgb(var(--accent-rgb) / 0.36)';
  const lightSpillOuter = 'rgb(var(--accent-rgb) / 0.14)';

  return (
    <div className={`flex flex-col items-center select-none ${className}`}>
      <button
        type="button"
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        aria-label={`Current visual theme: ${persistentTheme}. Click to activate ${
          persistentTheme === 'emerald' ? 'Yellow' : 'Emerald'
        } theme.`}
        className="group relative flex items-center justify-center rounded-full cursor-pointer touch-manipulation focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] transition-[transform] duration-200 active:scale-[0.98]"
        style={{ width: size, height: size }}
      >
        {/* Ambient radial light spill (pure gradient, zero CSS blur filter cost on mobile GPUs) */}
        <div
          className={`absolute -inset-10 sm:-inset-14 rounded-full pointer-events-none transition-[opacity,transform] duration-300 ${
            isHovered ? 'opacity-90 scale-110' : 'opacity-45 scale-100'
          }`}
          style={{
            background: `radial-gradient(circle, ${lightSpillInner} 0%, ${lightSpillOuter} 38%, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        {/* Smooth hover scale wrapper */}
        <motion.div
          animate={{ scale: isHovered ? 1.06 : 1 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="relative z-10 w-full h-full flex items-center justify-center"
        >
          <canvas
            ref={canvasRef}
            width={size}
            height={size}
            aria-hidden="true"
            className="w-full h-full block"
          />
        </motion.div>
      </button>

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
