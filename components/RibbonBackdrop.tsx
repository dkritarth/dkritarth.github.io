import React, { useRef } from 'react';
import { useAnimatedPaths } from './useAnimatedPaths';

/** A 3D ribbon that twists down the page and turns with the scroll. News page background. */
const WIDTH = 420;
const HEIGHT = 900;
const STRANDS = 17;
const STEPS = 70;

const strandPath = (strand: number, time: number, scroll: number) => {
  const offset = (2 * strand) / (STRANDS - 1) - 1;
  let d = '';
  for (let i = 0; i <= STEPS; i++) {
    const y = (HEIGHT * i) / STEPS;
    const angle = y * 0.0062 + time * 0.22 + scroll * 0.0022;
    // Strands turned toward the viewer are drawn a little larger.
    const near = 1 / (1 - 0.4 * offset * Math.sin(angle));
    const center = WIDTH / 2 + 34 * Math.sin(y * 0.0043 - time * 0.15);
    d += `${i ? 'L' : 'M'}${(center + 128 * offset * Math.cos(angle) * near).toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
};

const drawAt = (time: number, scroll: number) =>
  Array.from({ length: STRANDS }, (_, i) => strandPath(i, time, scroll));
const draw = (time: number) => drawAt(time, window.scrollY);
const FIRST = drawAt(0, 0);

export const RibbonBackdrop: React.FC<{ className?: string }> = ({ className = '' }) => {
  const svg = useRef<SVGSVGElement>(null);
  useAnimatedPaths(svg, draw);

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={`backdrop pointer-events-none ${className}`}
      fill="none"
      strokeLinejoin="round"
    >
      {FIRST.map((d, i) => (
        <path
          key={i}
          d={d}
          vectorEffect="non-scaling-stroke"
          className={i === STRANDS - 1 ? 'stroke-accent' : 'stroke-ink-400'}
          strokeOpacity={i === STRANDS - 1 ? 0.9 : 0.5}
        />
      ))}
    </svg>
  );
};
