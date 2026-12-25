import React, { useMemo, useRef } from 'react';
import { useAnimatedPaths } from './useAnimatedPaths';

/**
 * A slowly moving 3D surface made of sine and cosine waves, drawn as a wire mesh.
 * Decoration only. Page headings have their own shapes, `band` fills the gap between
 * two sections, and `sea` is the background of the blog page.
 */
export type WaveKind = 'swell' | 'crossing' | 'ripples' | 'band' | 'sea';

/** Height of the surface at (x, z) for a time in seconds. */
const HEIGHTS: Record<WaveKind, (x: number, z: number, time: number) => number> = {
  swell: (x, z, t) => 0.2 * Math.sin(2.4 * x + 0.8 * z - 0.6 * t) + 0.08 * Math.cos(3 * z + 0.4 * t),
  crossing: (x, z, t) => 0.15 * (Math.sin(3.4 * x + 2.6 * z - 0.7 * t) + Math.cos(3.4 * x - 2.6 * z + 0.5 * t)),
  ripples: (x, z, t) => {
    const r = Math.hypot(x, z * 1.2);
    return (0.3 * Math.cos(6.5 * r - 1.1 * t)) / (1 + 1.3 * r * r);
  },
  band: (x, z, t) =>
    0.15 * Math.sin(1.7 * x + 1.1 * z - 0.45 * t) + 0.1 * Math.cos(2.9 * x - 1.7 * z + 0.35 * t),
  sea: (x, z, t) =>
    0.17 * Math.sin(1.5 * x + 1.3 * z - 0.4 * t) + 0.11 * Math.cos(2.4 * x - 1.9 * z + 0.3 * t),
};

type View = { width: number; height: number; halfX: number; halfZ: number; rows: number; cols: number; zoom: number; tilt: number };

const HEADING: View = { width: 1200, height: 150, halfX: 5.5, halfZ: 0.6, rows: 9, cols: 67, zoom: 620, tilt: 0.34 };
const BAND: View = { width: 1200, height: 280, halfX: 5.5, halfZ: 1.5, rows: 17, cols: 61, zoom: 700, tilt: 0.36 };
const SEA: View = { width: 1280, height: 800, halfX: 6, halfZ: 2.1, rows: 19, cols: 55, zoom: 760, tilt: 0.55 };
const VIEWS: Partial<Record<WaveKind, View>> = { band: BAND, sea: SEA };
const CAMERA_DISTANCE = 4;

/** Rows first, then columns, then the middle row again as the amber line. */
const drawSurface = (kind: WaveKind, view: View, time: number): string[] => {
  const height = HEIGHTS[kind];
  const [cosP, sinP] = [Math.cos(view.tilt), Math.sin(view.tilt)];

  const point = (x: number, z: number) => {
    const y = height(x, z, time);
    const scale = view.zoom / (CAMERA_DISTANCE + z * cosP - y * sinP);
    return `${(view.width / 2 + x * scale).toFixed(1)} ${(view.height / 2 - (y * cosP + z * sinP) * scale).toFixed(1)}`;
  };
  const line = (steps: number, at: (s: number) => string) =>
    'M' + Array.from({ length: steps + 1 }, (_, i) => at((2 * i) / steps - 1)).join('L');

  const row = (z: number) => line(170, (s) => point(s * view.halfX, z));
  return [
    ...Array.from({ length: view.rows }, (_, i) => row(((2 * i) / (view.rows - 1) - 1) * view.halfZ)),
    ...Array.from({ length: view.cols }, (_, i) => {
      const x = ((2 * i) / (view.cols - 1) - 1) * view.halfX;
      return line(12, (s) => point(x, s * view.halfZ));
    }),
    row(0),
  ];
};

type WaveSurfaceProps = { kind: WaveKind; className?: string };

export const WaveSurface: React.FC<WaveSurfaceProps> = ({ kind, className = '' }) => {
  const svg = useRef<SVGSVGElement>(null);
  const view = VIEWS[kind] ?? HEADING;
  const draw = useMemo(() => (time: number) => drawSurface(kind, view, time), [kind, view]);
  const paths = useMemo(() => draw(0), [draw]);
  useAnimatedPaths(svg, draw);

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox={`0 0 ${view.width} ${view.height}`}
      preserveAspectRatio="xMidYMid slice"
      className={`wave-surface pointer-events-none ${className}`}
      fill="none"
      strokeLinejoin="round"
    >
      {paths.map((d, i) => {
        const amber = i === paths.length - 1;
        return (
          <path
            key={i}
            d={d}
            vectorEffect="non-scaling-stroke"
            className={amber ? 'stroke-accent' : 'stroke-ink-400'}
            strokeOpacity={amber ? 0.9 : i < view.rows ? 0.5 : 0.22}
          />
        );
      })}
    </svg>
  );
};

/** A narrow wave behind a page heading, for the `backdrop` of the first `Section`. Fainter behind the words. */
export const HeadingWave: React.FC<{ kind: WaveKind }> = ({ kind }) => (
  <WaveSurface kind={kind} className="heading-wave absolute left-0 top-[62px] h-[160px] w-full" />
);

/**
 * Fills the space two stacked sections leave between them, without adding height, and
 * fades out behind the text on both sides. The section below must have no background.
 */
export const SectionGapWave: React.FC = () => (
  <div className="relative h-0">
    <WaveSurface kind="band" className="section-gap-wave absolute -top-28 left-0 h-56 w-full md:-top-44 md:h-[352px]" />
  </div>
);
