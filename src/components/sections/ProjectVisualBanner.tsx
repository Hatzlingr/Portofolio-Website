import React, { useId } from 'react';
import Image from 'next/image';
import type { ProjectItem } from '@/data/portfolio';

interface ProjectVisualBannerProps {
  project: ProjectItem;
  variant?: 'card' | 'hero';
}

function SplitNotaSchematic() {
  const uid = useId().replace(/:/g, '');
  const gridId = `sn-grid-${uid}`;
  const scanId = `sn-scan-${uid}`;

  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Subtle coordinate background */}
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="var(--border)" strokeWidth="0.6" strokeOpacity="0.45" />
        </pattern>
        <linearGradient id={scanId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="400" height="176" fill={`url(#${gridId})`} />

      {/* Receipt Wireframe (Left) */}
      <g transform="translate(52 24)">
        <rect
          x="0"
          y="0"
          width="112"
          height="128"
          rx="8"
          fill="var(--background)"
          fillOpacity="0.88"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        {/* Header line */}
        <rect x="16" y="16" width="52" height="5" rx="2.5" fill="var(--text-muted)" fillOpacity="0.45" />
        <rect x="82" y="16" width="14" height="5" rx="2.5" fill="var(--accent)" fillOpacity="0.65" />

        {/* Receipt rows */}
        <rect x="16" y="34" width="60" height="4" rx="2" fill="var(--border)" />
        <rect x="82" y="34" width="14" height="4" rx="2" fill="var(--text-muted)" fillOpacity="0.4" />
        <rect x="16" y="48" width="46" height="4" rx="2" fill="var(--border)" />
        <rect x="82" y="48" width="14" height="4" rx="2" fill="var(--text-muted)" fillOpacity="0.4" />
        <rect x="16" y="62" width="56" height="4" rx="2" fill="var(--accent)" fillOpacity="0.55" />
        <rect x="80" y="62" width="16" height="4" rx="2" fill="var(--accent)" fillOpacity="0.85" />
        <rect x="16" y="76" width="48" height="4" rx="2" fill="var(--border)" />
        <rect x="82" y="76" width="14" height="4" rx="2" fill="var(--text-muted)" fillOpacity="0.4" />

        {/* Divider & Total */}
        <line x1="16" y1="94" x2="96" y2="94" stroke="var(--border)" strokeDasharray="3 3" />
        <rect x="16" y="106" width="36" height="5" rx="2.5" fill="var(--text-muted)" fillOpacity="0.55" />
        <rect x="68" y="106" width="28" height="5" rx="2.5" fill="var(--accent)" fillOpacity="0.8" />

        {/* Active Gemini Scanline */}
        <line x1="-10" y1="64" x2="122" y2="64" stroke={`url(#${scanId})`} strokeWidth="2" />
      </g>

      {/* Connector paths from receipt to split nodes */}
      <path d="M 176 88 C 204 88, 206 48, 232 48" stroke="var(--border)" strokeWidth="1.2" />
      <path d="M 176 88 L 232 88" stroke="var(--accent)" strokeWidth="1.4" strokeOpacity="0.85" />
      <path d="M 176 88 C 204 88, 206 128, 232 128" stroke="var(--border)" strokeWidth="1.2" />

      {/* Split allocation cards (Right) */}
      <g transform="translate(232 32)">
        <rect x="0" y="0" width="116" height="32" rx="6" fill="var(--background)" fillOpacity="0.85" stroke="var(--border)" />
        <circle cx="14" cy="16" r="4" fill="var(--text-muted)" fillOpacity="0.5" />
        <rect x="26" y="13" width="44" height="6" rx="3" fill="var(--border)" />
        <rect x="82" y="13" width="22" height="6" rx="3" fill="var(--text-muted)" fillOpacity="0.45" />
      </g>
      <g transform="translate(232 72)">
        <rect x="0" y="0" width="116" height="32" rx="6" fill="var(--surface-raised)" fillOpacity="0.95" stroke="var(--accent)" strokeOpacity="0.65" />
        <circle cx="14" cy="16" r="4" fill="var(--accent)" />
        <rect x="26" y="13" width="48" height="6" rx="3" fill="var(--text-primary)" fillOpacity="0.7" />
        <rect x="82" y="13" width="22" height="6" rx="3" fill="var(--accent)" fillOpacity="0.85" />
      </g>
      <g transform="translate(232 112)">
        <rect x="0" y="0" width="116" height="32" rx="6" fill="var(--background)" fillOpacity="0.85" stroke="var(--border)" />
        <circle cx="14" cy="16" r="4" fill="var(--text-muted)" fillOpacity="0.5" />
        <rect x="26" y="13" width="38" height="6" rx="3" fill="var(--border)" />
        <rect x="82" y="13" width="22" height="6" rx="3" fill="var(--text-muted)" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

function ElitisripiwSchematic() {
  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Top & bottom cinema sprocket rail */}
      <line x1="0" y1="20" x2="400" y2="20" stroke="var(--border)" strokeOpacity="0.55" />
      <line x1="0" y1="156" x2="400" y2="156" stroke="var(--border)" strokeOpacity="0.55" />
      {Array.from({ length: 14 }).map((_, i) => (
        <React.Fragment key={i}>
          <rect x={12 + i * 28} y="7" width="10" height="6" rx="1.5" fill="var(--border)" fillOpacity="0.55" />
          <rect x={12 + i * 28} y="163" width="10" height="6" rx="1.5" fill="var(--border)" fillOpacity="0.55" />
        </React.Fragment>
      ))}

      {/* Left poster frame */}
      <g transform="translate(44 36)">
        <rect width="84" height="104" rx="8" fill="var(--background)" fillOpacity="0.82" stroke="var(--border)" />
        <rect x="10" y="10" width="64" height="58" rx="4" fill="var(--surface)" stroke="var(--border)" strokeOpacity="0.6" />
        <rect x="10" y="78" width="44" height="5" rx="2.5" fill="var(--text-muted)" fillOpacity="0.4" />
        <rect x="10" y="89" width="28" height="4" rx="2" fill="var(--border)" />
      </g>

      {/* Center highlighted review frame */}
      <g transform="translate(148 28)">
        <rect width="104" height="120" rx="8" fill="var(--surface-raised)" fillOpacity="0.95" stroke="var(--accent)" strokeOpacity="0.65" />
        <rect x="12" y="12" width="80" height="60" rx="4" fill="var(--background)" stroke="var(--accent)" strokeOpacity="0.35" />
        {/* Play / aperture mark */}
        <polygon points="48,34 62,42 48,50" fill="var(--accent)" fillOpacity="0.85" />
        {/* Rating pips */}
        <circle cx="18" cy="86" r="3" fill="var(--accent)" />
        <circle cx="29" cy="86" r="3" fill="var(--accent)" />
        <circle cx="40" cy="86" r="3" fill="var(--accent)" />
        <circle cx="51" cy="86" r="3" fill="var(--accent)" />
        <circle cx="62" cy="86" r="3" fill="var(--border)" />
        <rect x="12" y="98" width="66" height="5" rx="2.5" fill="var(--text-primary)" fillOpacity="0.65" />
        <rect x="12" y="108" width="42" height="4" rx="2" fill="var(--text-muted)" fillOpacity="0.45" />
      </g>

      {/* Right poster frame */}
      <g transform="translate(272 36)">
        <rect width="84" height="104" rx="8" fill="var(--background)" fillOpacity="0.82" stroke="var(--border)" />
        <rect x="10" y="10" width="64" height="58" rx="4" fill="var(--surface)" stroke="var(--border)" strokeOpacity="0.6" />
        <rect x="10" y="78" width="48" height="5" rx="2.5" fill="var(--text-muted)" fillOpacity="0.4" />
        <rect x="10" y="89" width="32" height="4" rx="2" fill="var(--border)" />
      </g>
    </svg>
  );
}

function ToxemiaSchematic() {
  // Isometric 4x4 dungeon floor grid centered at (200, 92)
  const tiles: Array<{ cx: number; cy: number; active: boolean; core: boolean }> = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const cx = 200 + (col - row) * 34;
      const cy = 44 + (col + row) * 18;
      const isCore = row === 1 && col === 2;
      const active =
        isCore ||
        (row === 1 && col === 1) ||
        (row === 2 && col === 1) ||
        (row === 2 && col === 2);
      tiles.push({ cx, cy, active, core: isCore });
    }
  }

  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Subtle radar rings behind dungeon */}
      <ellipse cx="200" cy="96" rx="140" ry="62" stroke="var(--border)" strokeDasharray="3 5" strokeOpacity="0.55" />
      <ellipse cx="200" cy="96" rx="92" ry="40" stroke="var(--border)" strokeOpacity="0.45" />

      {/* Isometric dungeon tiles */}
      {tiles.map((tile, idx) => {
        const pts = `${tile.cx},${tile.cy - 15} ${tile.cx + 30},${tile.cy} ${tile.cx},${tile.cy + 15} ${tile.cx - 30},${tile.cy}`;
        return (
          <polygon
            key={idx}
            points={pts}
            fill={
              tile.core
                ? 'rgb(var(--accent-rgb) / 0.22)'
                : tile.active
                  ? 'var(--surface-raised)'
                  : 'var(--background)'
            }
            fillOpacity={tile.core ? 1 : 0.88}
            stroke={tile.core || tile.active ? 'var(--accent)' : 'var(--border)'}
            strokeOpacity={tile.core ? 0.9 : tile.active ? 0.45 : 0.7}
            strokeWidth={tile.core ? 1.4 : 1}
          />
        );
      })}

      {/* Waypoint path across active dungeon chambers */}
      <polyline
        points="166,98 200,116 234,98"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />
      <circle cx="166" cy="98" r="3.5" fill="var(--text-primary)" />
      <circle cx="234" cy="98" r="4.5" fill="var(--accent)" />
    </svg>
  );
}

function HiraganaDtwSchematic() {
  const uid = useId().replace(/:/g, '');
  const gridId = `hd-grid-${uid}`;

  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" stroke="var(--border)" strokeWidth="0.6" strokeOpacity="0.45" />
        </pattern>
      </defs>
      <rect width="400" height="176" fill={`url(#${gridId})`} />

      {/* Stroke Capture Canvas (Left) */}
      <g transform="translate(46 22)">
        <rect
          width="132"
          height="132"
          rx="10"
          fill="var(--background)"
          fillOpacity="0.9"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        {/* Crosshair guides */}
        <line x1="66" y1="12" x2="66" y2="120" stroke="var(--border)" strokeDasharray="3 4" strokeOpacity="0.6" />
        <line x1="12" y1="66" x2="120" y2="66" stroke="var(--border)" strokeDasharray="3 4" strokeOpacity="0.6" />

        {/* Stylized Hiragana stroke trajectory */}
        <path
          d="M 28 38 C 52 34, 82 32, 102 36"
          stroke="var(--text-primary)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 62 22 C 58 52, 56 84, 64 108"
          stroke="var(--text-primary)"
          strokeOpacity="0.8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M 88 54 C 76 86, 46 108, 34 94 C 24 82, 46 60, 82 64 C 106 67, 108 98, 84 110"
          stroke="var(--accent)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />

        {/* Sampled arc-length waypoints */}
        <circle cx="28" cy="38" r="2.8" fill="var(--accent)" />
        <circle cx="62" cy="22" r="2.8" fill="var(--accent)" />
        <circle cx="88" cy="54" r="3" fill="var(--accent)" />
        <circle cx="48" cy="96" r="2.5" fill="var(--accent-bright)" />
        <circle cx="84" cy="110" r="3" fill="var(--accent-bright)" />
      </g>

      {/* Connector to DTW Warping Window */}
      <line x1="186" y1="88" x2="218" y2="88" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 4" />

      {/* Sakoe-Chiba 2D DTW Band Matrix (Right) */}
      <g transform="translate(226 26)">
        <rect
          width="124"
          height="124"
          rx="10"
          fill="var(--background)"
          fillOpacity="0.88"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        {Array.from({ length: 6 }).map((_, r) =>
          Array.from({ length: 6 }).map((__, c) => {
            const dist = Math.abs(r - c);
            const isDiagonal = dist === 0;
            const inBand = dist <= 1;
            return (
              <rect
                key={`${r}-${c}`}
                x={14 + c * 16}
                y={14 + r * 16}
                width="12"
                height="12"
                rx="2.5"
                fill={
                  isDiagonal
                    ? 'rgb(var(--accent-rgb) / 0.4)'
                    : inBand
                      ? 'var(--surface-raised)'
                      : 'var(--surface)'
                }
                stroke={isDiagonal ? 'var(--accent)' : 'var(--border)'}
                strokeOpacity={isDiagonal ? 0.9 : inBand ? 0.7 : 0.35}
                strokeWidth="0.9"
              />
            );
          }),
        )}
        {/* Optimal DTW alignment path */}
        <polyline
          points="20,20 36,36 52,52 68,68 84,84 100,100"
          stroke="var(--accent)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

function BotEchoFileSchematic() {
  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Subtle horizontal lanes */}
      <line x1="24" y1="64" x2="376" y2="64" stroke="var(--border)" strokeOpacity="0.35" />
      <line x1="24" y1="112" x2="376" y2="112" stroke="var(--border)" strokeOpacity="0.35" />

      {/* Sender File Node (Left) */}
      <g transform="translate(46 48)">
        <rect
          width="80"
          height="80"
          rx="10"
          fill="var(--background)"
          fillOpacity="0.9"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        <path d="M 26 22 H 46 L 54 30 V 58 H 26 Z" stroke="var(--text-primary)" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M 46 22 V 30 H 54" stroke="var(--text-primary)" strokeWidth="1.4" strokeLinejoin="round" />
        <line x1="32" y1="40" x2="48" y2="40" stroke="var(--accent)" strokeWidth="1.5" />
        <line x1="32" y1="48" x2="44" y2="48" stroke="var(--text-muted)" strokeWidth="1.4" />
      </g>

      {/* Outbound & Echo Return Channels */}
      <path d="M 134 68 H 204" stroke="var(--text-muted)" strokeWidth="1.5" strokeDasharray="4 4" />
      <polygon points="204,64 212,68 204,72" fill="var(--text-muted)" />

      <path d="M 212 108 H 142" stroke="var(--accent)" strokeWidth="1.8" />
      <polygon points="142,104 134,108 142,112" fill="var(--accent)" />

      {/* Central Echo Relay Node (Right-Center) */}
      <g transform="translate(220 38)">
        <rect
          width="132"
          height="100"
          rx="12"
          fill="var(--surface-raised)"
          fillOpacity="0.92"
          stroke="var(--accent)"
          strokeOpacity="0.65"
          strokeWidth="1.3"
        />
        {/* Relay header bar */}
        <circle cx="18" cy="20" r="3.5" fill="var(--accent)" />
        <rect x="28" y="17" width="54" height="6" rx="3" fill="var(--text-primary)" fillOpacity="0.7" />
        <rect x="96" y="17" width="20" height="6" rx="3" fill="var(--accent)" fillOpacity="0.45" />

        {/* Pipeline stages */}
        <rect x="16" y="38" width="100" height="14" rx="4" fill="var(--background)" stroke="var(--border)" />
        <rect x="24" y="43" width="42" height="4" rx="2" fill="var(--text-muted)" fillOpacity="0.6" />
        <circle cx="104" cy="45" r="2.5" fill="var(--accent)" />

        <rect x="16" y="58" width="100" height="14" rx="4" fill="var(--background)" stroke="var(--border)" />
        <rect x="24" y="63" width="56" height="4" rx="2" fill="var(--accent)" fillOpacity="0.8" />
        <circle cx="104" cy="65" r="2.5" fill="var(--accent)" />

        <rect x="16" y="78" width="100" height="10" rx="3" fill="var(--background)" fillOpacity="0.6" />
        <rect x="24" y="81" width="34" height="4" rx="2" fill="var(--border)" />
      </g>
    </svg>
  );
}

function GemaSchematic() {
  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Facility Room Blueprint Frame */}
      <rect
        x="42"
        y="22"
        width="316"
        height="132"
        rx="10"
        fill="var(--background)"
        fillOpacity="0.88"
        stroke="var(--border)"
        strokeWidth="1.2"
      />
      {/* Internal Facility Walls & Bulkhead Gate */}
      <line x1="196" y1="22" x2="196" y2="66" stroke="var(--border)" strokeWidth="2.5" />
      <line x1="196" y1="108" x2="196" y2="154" stroke="var(--border)" strokeWidth="2.5" />
      <line x1="196" y1="68" x2="196" y2="106" stroke="var(--accent)" strokeWidth="2.2" strokeDasharray="5 3" />

      {/* Pressure Plate & Signal Wire to Bulkhead Gate */}
      <rect x="86" y="102" width="28" height="24" rx="4" fill="var(--surface-raised)" stroke="var(--accent)" strokeOpacity="0.8" />
      <path d="M 114 114 H 164 V 88 H 196" stroke="var(--accent)" strokeWidth="1.4" strokeOpacity="0.7" />

      {/* Echo Replay Trail (Ghost -> Current Operator) */}
      <path
        d="M 76 58 C 102 58, 100 90, 100 114"
        stroke="var(--accent)"
        strokeWidth="1.6"
        strokeDasharray="4 4"
      />
      {/* Echo ghost holding plate */}
      <circle cx="100" cy="114" r="9" fill="rgb(var(--accent-rgb) / 0.2)" stroke="var(--accent)" strokeDasharray="3 2" />
      <circle cx="100" cy="114" r="3" fill="var(--accent)" />
      {/* Active player node */}
      <circle cx="152" cy="60" r="6" fill="var(--text-primary)" />

      {/* Patrolling Guard & Raycast VisionCone (Right chamber) */}
      <path
        d="M 304 88 L 222 52 A 92 92 0 0 0 222 124 Z"
        fill="rgb(var(--accent-rgb) / 0.14)"
        stroke="var(--accent)"
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      <circle cx="304" cy="88" r="7" fill="var(--surface-raised)" stroke="var(--accent)" strokeWidth="1.6" />
      <circle cx="304" cy="88" r="2.5" fill="var(--accent)" />
    </svg>
  );
}

function GadaDssSchematic() {
  const uid = useId().replace(/:/g, '');
  const gridId = `gd-grid-${uid}`;

  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke="var(--border)" strokeWidth="0.6" strokeOpacity="0.4" />
        </pattern>
      </defs>
      <rect width="400" height="176" fill={`url(#${gridId})`} />

      {/* Left: Decision Matrix (Alternatives x Criteria) */}
      <g transform="translate(42 26)">
        <rect
          width="136"
          height="124"
          rx="10"
          fill="var(--background)"
          fillOpacity="0.9"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        {/* Header row */}
        <rect x="14" y="14" width="24" height="8" rx="2" fill="var(--text-muted)" fillOpacity="0.4" />
        <rect x="46" y="14" width="20" height="8" rx="2" fill="var(--accent)" fillOpacity="0.55" />
        <rect x="74" y="14" width="20" height="8" rx="2" fill="var(--accent)" fillOpacity="0.35" />
        <rect x="102" y="14" width="20" height="8" rx="2" fill="var(--accent)" fillOpacity="0.45" />

        {/* Matrix cells */}
        {[0, 1, 2, 3].map((row) => (
          <g key={row} transform={`translate(0 ${34 + row * 20})`}>
            <rect
              x="14"
              y="0"
              width="24"
              height="10"
              rx="2.5"
              fill={row === 0 ? 'var(--accent)' : 'var(--surface-raised)'}
              fillOpacity={row === 0 ? 0.3 : 1}
              stroke={row === 0 ? 'var(--accent)' : 'var(--border)'}
              strokeWidth="0.8"
            />
            {[46, 74, 102].map((x, col) => (
              <rect
                key={col}
                x={x}
                y="0"
                width="20"
                height="10"
                rx="2.5"
                fill={
                  row === 0 && col === 0
                    ? 'rgb(var(--accent-rgb) / 0.45)'
                    : (row + col) % 2 === 0
                      ? 'var(--surface-raised)'
                      : 'var(--surface)'
                }
                stroke={row === 0 ? 'var(--accent)' : 'var(--border)'}
                strokeOpacity={row === 0 ? 0.75 : 0.6}
                strokeWidth="0.8"
              />
            ))}
          </g>
        ))}
      </g>

      {/* Connector to Ranking Output */}
      <line x1="184" y1="88" x2="216" y2="88" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 4" />
      <polygon points="214,84 222,88 214,92" fill="var(--accent)" />

      {/* Right: Consensus Ranking Bar Chart */}
      <g transform="translate(226 26)">
        <rect
          width="132"
          height="124"
          rx="10"
          fill="var(--surface-raised)"
          fillOpacity="0.92"
          stroke="var(--accent)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        <rect x="16" y="16" width="54" height="6" rx="3" fill="var(--text-primary)" fillOpacity="0.7" />
        <circle cx="110" cy="19" r="3.5" fill="var(--accent)" />

        {/* Ranked horizontal bars */}
        <rect x="16" y="36" width="96" height="12" rx="3" fill="var(--accent)" fillOpacity="0.85" />
        <rect x="16" y="56" width="76" height="12" rx="3" fill="var(--accent)" fillOpacity="0.45" />
        <rect x="16" y="76" width="58" height="12" rx="3" fill="var(--text-muted)" fillOpacity="0.4" />
        <rect x="16" y="96" width="40" height="12" rx="3" fill="var(--border)" fillOpacity="0.9" />
      </g>
    </svg>
  );
}

function MlHealthAnalyticsSchematic() {
  const clusterA = [
    [78, 56],
    [94, 48],
    [104, 66],
    [84, 74],
    [114, 54],
  ];
  const clusterB = [
    [176, 108],
    [194, 98],
    [206, 118],
    [186, 126],
    [164, 120],
  ];
  const clusterC = [
    [146, 46],
    [162, 38],
    [170, 56],
    [154, 62],
  ];

  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Left-Center: K-Means Scatter Plot Frame */}
      <g>
        <rect
          x="38"
          y="20"
          width="206"
          height="136"
          rx="10"
          fill="var(--background)"
          fillOpacity="0.9"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        {/* Axes */}
        <line x1="56" y1="36" x2="56" y2="140" stroke="var(--border)" strokeWidth="1" />
        <line x1="56" y1="140" x2="226" y2="140" stroke="var(--border)" strokeWidth="1" />

        {/* Cluster regions */}
        <circle cx="95" cy="60" r="28" fill="rgb(var(--accent-rgb) / 0.1)" stroke="var(--accent)" strokeDasharray="3 3" strokeOpacity="0.65" />
        <circle cx="186" cy="114" r="28" fill="var(--surface-raised)" fillOpacity="0.6" stroke="var(--border)" strokeDasharray="3 3" />
        <circle cx="158" cy="50" r="22" fill="var(--surface)" fillOpacity="0.7" stroke="var(--text-muted)" strokeDasharray="3 3" strokeOpacity="0.5" />

        {/* Data points */}
        {clusterA.map(([cx, cy], i) => (
          <circle key={`a-${i}`} cx={cx} cy={cy} r="3" fill="var(--accent)" />
        ))}
        {clusterB.map(([cx, cy], i) => (
          <circle key={`b-${i}`} cx={cx} cy={cy} r="3" fill="var(--text-primary)" fillOpacity="0.7" />
        ))}
        {clusterC.map(([cx, cy], i) => (
          <circle key={`c-${i}`} cx={cx} cy={cy} r="2.8" fill="var(--text-muted)" fillOpacity="0.75" />
        ))}

        {/* Cluster centroids */}
        <circle cx="95" cy="60" r="5.5" stroke="var(--accent-bright)" strokeWidth="1.5" />
        <circle cx="186" cy="114" r="5" stroke="var(--text-primary)" strokeWidth="1.2" strokeOpacity="0.8" />
        <circle cx="158" cy="50" r="4.5" stroke="var(--text-muted)" strokeWidth="1.2" />
      </g>

      {/* Right: Streamlit Risk & Trend Panel */}
      <g transform="translate(260 28)">
        <rect
          width="102"
          height="120"
          rx="10"
          fill="var(--surface-raised)"
          fillOpacity="0.92"
          stroke="var(--border)"
          strokeWidth="1.2"
        />
        <rect x="14" y="14" width="46" height="5" rx="2.5" fill="var(--text-primary)" fillOpacity="0.7" />
        <circle cx="84" cy="16.5" r="3" fill="var(--accent)" />

        {/* Trend sparkline */}
        <polyline
          points="14,68 32,56 50,62 68,42 86,48"
          stroke="var(--accent)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="68" cy="42" r="2.8" fill="var(--accent-bright)" />

        {/* Risk level bars */}
        <rect x="14" y="84" width="74" height="6" rx="3" fill="var(--background)" stroke="var(--border)" />
        <rect x="14" y="84" width="52" height="6" rx="3" fill="var(--accent)" fillOpacity="0.8" />
        <rect x="14" y="98" width="74" height="6" rx="3" fill="var(--background)" stroke="var(--border)" />
        <rect x="14" y="98" width="36" height="6" rx="3" fill="var(--text-muted)" fillOpacity="0.6" />
      </g>
    </svg>
  );
}

function DefaultSchematic() {
  return (
    <svg
      viewBox="0 0 400 176"
      fill="none"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <circle cx="200" cy="88" r="56" stroke="var(--border)" strokeDasharray="3 5" />
      <circle cx="200" cy="88" r="34" stroke="var(--accent)" strokeOpacity="0.5" />
      <circle cx="200" cy="88" r="6" fill="var(--accent)" />
      <line x1="80" y1="88" x2="144" y2="88" stroke="var(--border)" />
      <line x1="256" y1="88" x2="320" y2="88" stroke="var(--border)" />
    </svg>
  );
}

export function ProjectVisualBanner({
  project,
  variant = 'card',
}: ProjectVisualBannerProps) {
  const heightClass =
    variant === 'hero' ? 'aspect-[21/9] w-full' : 'h-40 sm:h-44 w-full';

  if (project.coverImage) {
    return (
      <div
        className={`relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--background)] ${
          variant === 'hero' ? 'border rounded-2xl' : ''
        } ${heightClass}`}
      >
        <Image
          src={project.coverImage}
          alt={`${project.title} preview`}
          fill
          sizes={variant === 'hero' ? '(max-width: 1024px) 100vw, 80vw' : '(max-width: 768px) 100vw, 50vw'}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface)]/80 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--background)]/80 ${heightClass}`}
    >
      {project.id === 'splitnota' ? (
        <SplitNotaSchematic />
      ) : project.id === 'movie-review-laravel' ? (
        <ElitisripiwSchematic />
      ) : project.id === 'toxemia-game' ? (
        <ToxemiaSchematic />
      ) : project.id === 'hiragana-dtw-recognizer' ? (
        <HiraganaDtwSchematic />
      ) : project.id === 'bot-echo-file' ? (
        <BotEchoFileSchematic />
      ) : project.id === 'gema-when-yah' ? (
        <GemaSchematic />
      ) : project.id === 'gada-dss' ? (
        <GadaDssSchematic />
      ) : project.id === 'ml-chronic-disease-children' ? (
        <MlHealthAnalyticsSchematic />
      ) : (
        <DefaultSchematic />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface)]/85 via-transparent to-transparent"
      />
    </div>
  );
}
