import React, { useRef } from 'react';
import { useAnimatedPaths } from './useAnimatedPaths';

/**
 * Rows of short dashes that turn like wind marks on a weather map, with an amber
 * gust passing through. Not real data. Fills the space above the footer.
 */
const WIDTH = 1200;
const HEIGHT = 190;
const GAP = 22;
const COLS = Math.floor(WIDTH / GAP);
const ROWS = Math.floor(HEIGHT / GAP);
const GUST_SPEED = 60;
const GUST_WIDTH = 75;

/** Three paths: calm dashes, dashes near the gust, and the gust itself. */
const drawAll = (time: number): string[] => {
  const paths = ['', '', ''];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const x = (c + 0.5 + (r % 2) * 0.5) * GAP;
      const y = (r + 0.7) * GAP;
      // The gust leaves on the right, then comes back in from the left.
      const front = ((time * GUST_SPEED + 900) % (WIDTH + 500)) - 250 + 55 * Math.sin(y * 0.022 + time * 0.3);
      const gust = Math.exp(-(((x - front) / GUST_WIDTH) ** 2));
      const calm = 0.75 * Math.sin(x * 0.0065 + time * 0.4) + 0.6 * Math.cos(y * 0.02 + x * 0.004 - time * 0.3);
      const angle = calm * (1 - gust) - 0.5 * gust;
      const half = 4 + 2 * Math.sin(x * 0.012 - y * 0.02 + time * 0.5) + 5 * gust;
      const dx = half * Math.cos(angle);
      const dy = half * Math.sin(angle);
      const group = gust > 0.55 ? 2 : gust > 0.12 ? 1 : 0;
      paths[group] += `M${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}L${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`;
    }
  }
  return paths;
};

const FIRST = drawAll(0);
const OPACITY = [0.45, 0.8, 0.95];

/** Sits on the footer's top edge and fades out upward, without covering clicks. */
export const WindField: React.FC = () => {
  const svg = useRef<SVGSVGElement>(null);
  useAnimatedPaths(svg, drawAll);

  return (
    <div className="relative h-0">
      <svg
        ref={svg}
        aria-hidden
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="xMidYMax slice"
        className="wind-field pointer-events-none absolute bottom-0 left-0 h-[130px] w-full md:h-[190px]"
        fill="none"
        strokeLinecap="round"
      >
        {FIRST.map((d, i) => (
          <path
            key={i}
            d={d}
            vectorEffect="non-scaling-stroke"
            className={i === 2 ? 'stroke-accent' : 'stroke-ink-400'}
            strokeOpacity={OPACITY[i]}
            strokeWidth={i === 2 ? 1.6 : 1.2}
          />
        ))}
      </svg>
    </div>
  );
};
