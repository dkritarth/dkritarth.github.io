import React, { useRef } from 'react';
import type { BlogPost, PostArtKind } from '../types';
import { useAnimatedPaths } from './useAnimatedPaths';

/**
 * One moving line drawing per blog post, on a 200 by 120 grid. The last path is amber.
 * It fills its box, behind the text of the blog card and of the post itself.
 */
type Draw = (time: number) => string[];

const line = (points: number, at: (s: number) => [number, number]) => {
  let d = '';
  for (let i = 0; i <= points; i++) {
    const [x, y] = at(i / points);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d;
};
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

const DRAWINGS: Record<PostArtKind, Draw> = {
  // Costs climb while one flat price stays put.
  rise: (time) => [
    ...range(8).map((i) =>
      line(30, (s) => [200 * s, 108 - (12 + 11 * i) * s ** 2.4 - 2.5 * s * Math.sin(5 * s + i * 0.7 - time * 1.6)]),
    ),
    line(1, (s) => [200 * s, 112]),
  ],
  // Straight lines pass a point and come out different.
  shift: (time) => [
    ...range(8).filter((i) => i !== 4).map((i) => shiftLine(i, time)),
    shiftLine(4, time),
  ],
  // Two tries from the same start. One gets through and the others circle back.
  split: (time) => [
    ...range(6).map((i) =>
      line(50, (s) => {
        const turn = Math.max(0, s - 0.35) / 0.65;
        const angle = turn * (4.6 + 0.16 * i) + 0.05 * Math.sin(time * 1.5 + i);
        const r = 5 + 2.2 * i;
        return turn === 0
          ? [290 * s, 46 + 60 * s ** 2]
          : [101.5 + r * Math.sin(angle), 53.35 + r - r * Math.cos(angle)];
      }),
    ),
    line(40, (s) => [200 * s, 46 - 17 * s ** 2 + 3 * s * Math.sin(8 * s - time * 1.6)]),
  ],
  // Layers around a small core.
  rings: (time) => range(7).reverse().map((i) =>
    line(60, (s) => {
      const a = s * Math.PI * 2;
      const r = 6 + 7.5 * i + 0.45 * i * Math.sin(3 * a + i * 0.6 + time * 0.9);
      return [158 + 1.35 * r * Math.cos(a), 60 + r * Math.sin(a)];
    }),
  ),
};

function shiftLine(i: number, time: number) {
  return line(60, (s) => {
    const after = Math.max(0, Math.min(1, (s - 0.35) / 0.4));
    const ease = after * after * (3 - 2 * after);
    return [200 * s, 25 + 10 * i + ease * 13 * Math.sin(11 * s + i * 0.35 - time * 1.4)];
  });
}

const KINDS = Object.keys(DRAWINGS) as PostArtKind[];

const artFor = (post: BlogPost): PostArtKind =>
  post.art ?? KINDS[Array.from(post.slug).reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % KINDS.length];

type PostArtProps = {
  post: BlogPost;
  className?: string;
};

export const PostArt: React.FC<PostArtProps> = ({ post, className = '' }) => {
  const svg = useRef<SVGSVGElement>(null);
  const kind = artFor(post);
  const draw = DRAWINGS[kind];
  useAnimatedPaths(svg, draw);
  // Drawn once per post, so a re-render does not reset a moving drawing.
  const paths = React.useMemo(() => draw(0), [draw]);

  return (
    <svg
      ref={svg}
      aria-hidden
      viewBox="0 0 200 120"
      preserveAspectRatio={kind === 'rise' ? 'xMidYMax slice' : 'xMidYMid slice'}
      className={`post-art pointer-events-none ${className}`}
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          vectorEffect="non-scaling-stroke"
          className={i === paths.length - 1 ? 'stroke-accent' : 'stroke-ink-400'}
          strokeOpacity={i === paths.length - 1 ? 1 : 0.6}
          strokeWidth={i === paths.length - 1 ? 1.6 : 1}
        />
      ))}
    </svg>
  );
};
