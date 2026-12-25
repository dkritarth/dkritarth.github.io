import React, { useRef } from 'react';
import { useAnimatedPaths } from './useAnimatedPaths';

/**
 * Faint animated background of an ensemble forecast, not real data. Grey lines are
 * the original members. Amber lines are the same members after a nudge to the
 * starting point. The lines run below the intro text and only rise and spread
 * behind the photo, so the text stays clear. They stay still with reduced motion.
 */
const WIDTH = 1000;
const HEIGHT = 400;
const START_Y = 386;
const STEPS = 48;

const MEMBERS = Array.from({ length: 14 }, (_, i) => {
  // Fixed pseudo-random values, so the drawing is the same on every visit.
  const rand = (k: number) => {
    const x = Math.sin((i + 1) * 12.9898 + k * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    drift: (rand(1) - 0.5) * 110,
    wave: 8 + rand(2) * 16,
    phase: rand(3) * Math.PI * 2,
    sensitivity: 0.2 + rand(4) * 1.1,
  };
});

/** `time` is in seconds. */
const memberPath = (m: (typeof MEMBERS)[number], nudged: boolean, time: number) => {
  const nudge = nudged ? -0.75 - 0.25 * Math.sin(time * 0.35) : 0;
  let d = '';
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS;
    const y =
      START_Y +
      5 * Math.sin(7 * t - time * 0.3) -
      110 * t ** 4 +
      m.drift * t ** 3 +
      m.wave * t ** 2 * Math.sin(8 * t + m.phase - time * 0.45) +
      nudge * (3 + 135 * m.sensitivity * t ** 4);
    d += `${i ? 'L' : 'M'}${(WIDTH * t).toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
};

/** Grey members first, then the amber ones, in the order they are rendered. */
const drawAll = (time: number) => [false, true].flatMap((nudged) => MEMBERS.map((m) => memberPath(m, nudged, time)));

export const ForecastLines: React.FC<{ className?: string }> = ({ className = '' }) => {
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
      {[false, true].map((nudged) => (
        <g
          key={String(nudged)}
          className={nudged ? 'stroke-accent' : 'stroke-ink-400'}
          strokeOpacity={nudged ? 0.5 : 0.4}
        >
          {MEMBERS.map((m, i) => (
            <path key={i} d={memberPath(m, nudged, 0)} vectorEffect="non-scaling-stroke" />
          ))}
        </g>
      ))}
    </svg>
  );
};
