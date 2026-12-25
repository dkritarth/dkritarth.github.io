import React, { useRef } from 'react';
import { useAnimatedPaths } from './useAnimatedPaths';

/** A tangled scribble that straightens into clear lines. Decoration for the blog header. */
const WIDTH = 500;
const HEIGHT = 150;
const POINTS = 260;
const STRANDS = [0, 1, 2];

const strandPath = (strand: number, time: number) => {
  let d = '';
  for (let i = 0; i <= POINTS; i++) {
    const s = i / POINTS;
    // 1 inside the tangle, easing to 0 where the line is straight.
    const k = Math.min(1, Math.max(0, (0.78 - s) / 0.5));
    const tangle = k * k * (3 - 2 * k);
    const x =
      95 + 405 * s ** 2.2 + tangle * 78 * Math.sin(27 * s + strand * 0.5 + time * 0.1);
    const y =
      76 + (strand - 1) * 9 * (1 - tangle) + tangle * 54 * Math.sin(38 * s + strand * 1.1 - time * 0.16);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
};

const drawAll = (time: number) => STRANDS.map((strand) => strandPath(strand, time));

export const TangleLine: React.FC<{ className?: string }> = ({ className = '' }) => {
  const svg = useRef<SVGSVGElement>(null);
  useAnimatedPaths(svg, drawAll);

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      preserveAspectRatio="none"
      className={`forecast-lines pointer-events-none ${className}`}
      fill="none"
      strokeLinejoin="round"
    >
      {drawAll(0).map((d, i) => (
        <path
          key={i}
          d={d}
          vectorEffect="non-scaling-stroke"
          className={i === 1 ? 'stroke-accent' : 'stroke-ink-400'}
          strokeOpacity={i === 1 ? 0.8 : 0.4}
        />
      ))}
    </svg>
  );
};
