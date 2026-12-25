import { useEffect, useRef, type RefObject } from 'react';

const FRAME_MS = 1000 / 30;

/**
 * Redraws the `<path>` elements inside an SVG over time. `draw` returns one `d`
 * per path, in document order, for a time in seconds. Runs only while the SVG is
 * on screen, and never with reduced motion.
 */
export function useAnimatedPaths(ref: RefObject<SVGSVGElement | null>, draw: (time: number) => string[]) {
  const time = useRef(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const paths: NodeListOf<SVGPathElement> = el.querySelectorAll('path');
    let frame = 0;
    let last = 0;
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS - 2) return;
      // Cap the step so the lines do not jump after a pause.
      time.current += Math.min(now - last, 100) / 1000;
      last = now;
      draw(time.current).forEach((d, i) => paths[i]?.setAttribute('d', d));
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(loop);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [ref, draw]);
}
