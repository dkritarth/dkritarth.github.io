import React, { useRef } from 'react';
import { useAnimatedPaths } from './useAnimatedPaths';

/** A large 3D ring that rotates slowly, with one amber line wound around it. Projects page background. */
const WIDTH = 1280;
const HEIGHT = 800;
const RING = 2.15;
const TUBE = 0.8;
const HOOPS = 40;
const LOOPS = 12;
const CAMERA_DISTANCE = 7;
const ZOOM = 1500;
const TURN = Math.PI * 2;

const drawAll = (time: number): string[] => {
  const tilt = 1.05 + 0.18 * Math.sin(time * 0.11);
  const roll = 0.35 + 0.12 * Math.sin(time * 0.08);
  const spin = time * 0.06;
  const [cosT, sinT, cosR, sinR] = [Math.cos(tilt), Math.sin(tilt), Math.cos(roll), Math.sin(roll)];

  // `u` goes around the ring and `v` goes around the tube.
  const point = (u: number, v: number) => {
    const r = RING + TUBE * Math.cos(v);
    const x = r * Math.cos(u + spin);
    const y0 = r * Math.sin(u + spin);
    const z0 = TUBE * Math.sin(v);
    const y = y0 * cosT - z0 * sinT;
    const scale = ZOOM / (CAMERA_DISTANCE + y0 * sinT + z0 * cosT);
    return `${(WIDTH / 2 + (x * cosR - y * sinR) * scale).toFixed(1)} ${(HEIGHT / 2 + (x * sinR + y * cosR) * scale).toFixed(1)}`;
  };
  const line = (steps: number, at: (s: number) => string) =>
    'M' + Array.from({ length: steps + 1 }, (_, i) => at(i / steps)).join('L');

  return [
    ...Array.from({ length: HOOPS }, (_, i) => line(32, (s) => point((i / HOOPS) * TURN, s * TURN))),
    ...Array.from({ length: LOOPS }, (_, i) => line(110, (s) => point(s * TURN, (i / LOOPS) * TURN))),
    line(320, (s) => point(s * TURN * 2, s * TURN * 5 + time * 0.12)),
  ];
};

const FIRST = drawAll(0);

export const RingBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => {
  const svg = useRef<SVGSVGElement>(null);
  useAnimatedPaths(svg, drawAll);

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className={`backdrop pointer-events-none ${className}`}
      fill="none"
      strokeLinejoin="round"
    >
      {FIRST.map((d, i) => {
        const amber = i === FIRST.length - 1;
        return (
          <path
            key={i}
            d={d}
            vectorEffect="non-scaling-stroke"
            className={amber ? 'stroke-accent' : 'stroke-ink-400'}
            strokeOpacity={amber ? 0.9 : i < HOOPS ? 0.35 : 0.5}
          />
        );
      })}
    </svg>
  );
};
