import React, { useEffect, useRef } from 'react';

/**
 * Faint weather map contours that shift slowly, not real data. Drawn on a canvas
 * in the empty space beside the home page content. Still with reduced motion.
 */
const CELL = 14;
const LEVEL_GAP = 0.36;
const LEVEL_COUNT = 6;
const FRAME_MS = 1000 / 15;

/** Smooth made-up pressure field. `x` and `y` are in pixels, `time` in seconds. */
const pressure = (x: number, y: number, time: number) =>
  Math.sin(x / 130 + 0.9 * Math.sin(y / 210 + time * 0.07) + time * 0.05) +
  Math.cos(y / 150 - x / 260 + time * 0.06) +
  0.6 * Math.sin((x + y) / 190 - time * 0.04);

/** Adds the line where the field equals `level`, one grid cell at a time. */
const traceLevel = (ctx: CanvasRenderingContext2D, field: Float32Array, cols: number, rows: number, level: number) => {
  for (let r = 0; r < rows - 1; r++) {
    for (let c = 0; c < cols - 1; c++) {
      const i = r * cols + c;
      const a = field[i] - level;
      const b = field[i + 1] - level;
      const d = field[i + cols + 1] - level;
      const e = field[i + cols] - level;
      const points: number[] = [];
      if (a < 0 !== b < 0) points.push(c + a / (a - b), r);
      if (b < 0 !== d < 0) points.push(c + 1, r + b / (b - d));
      if (e < 0 !== d < 0) points.push(c + e / (e - d), r + 1);
      if (a < 0 !== e < 0) points.push(c, r + a / (a - e));
      for (let p = 0; p + 3 < points.length; p += 4) {
        ctx.moveTo(points[p] * CELL, points[p + 1] * CELL);
        ctx.lineTo(points[p + 2] * CELL, points[p + 3] * CELL);
      }
    }
  }
};

export const ContourLines: React.FC<{ className?: string }> = ({ className = '' }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0;
    let last = 0;
    let time = 0;

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.round(width * scale);
      const h = Math.round(height * scale);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cols = Math.ceil(width / CELL) + 1;
      const rows = Math.ceil(height / CELL) + 1;
      const field = new Float32Array(cols * rows);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) field[r * cols + c] = pressure(c * CELL, r * CELL, time);
      }

      const style = getComputedStyle(canvas);
      ctx.lineWidth = 1;
      ctx.strokeStyle = style.color;
      ctx.beginPath();
      for (let l = -LEVEL_COUNT; l <= LEVEL_COUNT; l++) {
        if (l !== 0) traceLevel(ctx, field, cols, rows, l * LEVEL_GAP);
      }
      ctx.stroke();
      // The middle contour uses the accent color, like the lines at the top.
      ctx.strokeStyle = `rgb(${style.getPropertyValue('--accent').trim()})`;
      ctx.beginPath();
      traceLevel(ctx, field, cols, rows, 0);
      ctx.stroke();
    };

    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < FRAME_MS - 2) return;
      // Cap the step so the contours do not jump after a pause.
      time += Math.min(now - last, 150) / 1000;
      last = now;
      draw();
    };

    // Animate only while the contours are on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    const size = new ResizeObserver(draw);
    const theme = new MutationObserver(draw);
    visibility.observe(canvas);
    size.observe(canvas);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      size.disconnect();
      theme.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={`contour-lines pointer-events-none text-ink-400 ${className}`} />;
};
