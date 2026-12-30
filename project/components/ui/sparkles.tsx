"use client";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

type SparklesProps = {
  className?: string;
  minSize: number;
  maxSize: number;
  /** Sparkles per 400 x 400 square. */
  particleDensity: number;
  particleColor?: string;
  /** How fast they twinkle. */
  speed?: number;
};

const LEVELS = 32;
const TAU = Math.PI * 2;
const between = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * The hero's sparkles. This draws the same field the tsParticles library drew,
 * by the same rules (count, size, drift, twinkle, fade in), at a fraction of the
 * work, so phones aren't held up. Please don't change the numbers.
 */
export function SparklesCore({ className, minSize, maxSize, particleDensity, particleColor = "#ffffff", speed = 4 }: SparklesProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    type Sparkle = { x: number; y: number; r: number; vx: number; vy: number; a: number; twinkle: number };
    let field: Sparkle[] = [];
    let w = 0;
    let h = 0;
    let ratio = 1;
    let frame = 0;
    let last = 0;

    const sparkle = (x = Math.random() * w, y = Math.random() * h): Sparkle => {
      const angle = Math.random() * TAU;
      const pace = between(0.1, 1) / 2;
      return {
        x,
        y,
        r: between(minSize, maxSize),
        vx: Math.cos(angle) * pace,
        vy: Math.sin(angle) * pace,
        a: between(0.1, 1),
        twinkle: (speed / 100) * Math.random() * (Math.random() < 0.5 ? -1 : 1),
      };
    };

    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      ratio = window.devicePixelRatio || 1;
      canvas.width = w * ratio;
      canvas.height = h * ratio;
      const count = Math.round((particleDensity * w * h) / 160_000);
      field = field.slice(0, count);
      while (field.length < count) field.push(sparkle());
      ctx.fillStyle = particleColor;
    };

    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      const step = last ? Math.min((now - last) * 0.06, 6) : 1; // 1 is a sixtieth of a second.
      last = now;
      const levels: Sparkle[][] = Array.from({ length: LEVELS }, () => []);
      for (const s of field) {
        s.x += s.vx * step;
        s.y += s.vy * step;
        // Off one edge, back on at the opposite one.
        if (s.x - s.r > w) [s.x, s.y] = [-s.r, Math.random() * h];
        else if (s.x + s.r < 0) [s.x, s.y] = [w + s.r, Math.random() * h];
        if (s.y - s.r > h) [s.x, s.y] = [Math.random() * w, -s.r];
        else if (s.y + s.r < 0) [s.x, s.y] = [Math.random() * w, h + s.r];
        if ((s.twinkle > 0 && s.a >= 1) || (s.twinkle < 0 && s.a <= 0.1)) s.twinkle = -s.twinkle;
        else s.a = Math.min(1, Math.max(0.1, s.a + s.twinkle * step));
        levels[Math.min(LEVELS - 1, Math.floor(s.a * LEVELS))].push(s);
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ctx.clearRect(0, 0, w, h);
      levels.forEach((group, i) => {
        if (!group.length) return;
        ctx.globalAlpha = (i + 0.5) / LEVELS;
        ctx.beginPath();
        for (const s of group) {
          ctx.moveTo(s.x + s.r, s.y);
          ctx.arc(s.x, s.y, s.r, 0, TAU);
        }
        ctx.fill();
      });
    };

    const play = (on: boolean) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (on) frame = requestAnimationFrame(draw);
    };

    // A click or tap on the field adds four more.
    const onClick = (e: MouseEvent) => {
      const box = canvas.getBoundingClientRect();
      const x = e.clientX - box.left;
      const y = e.clientY - box.top;
      if (x >= 0 && y >= 0 && x <= w && y <= h) for (let i = 0; i < 4; i++) field.push(sparkle(x, y));
    };

    resize();
    canvas.style.opacity = "1";
    const sizes = new ResizeObserver(() => (canvas.offsetWidth !== w || canvas.offsetHeight !== h) && resize());
    const view = new IntersectionObserver(([entry]) => play(entry.isIntersecting));
    sizes.observe(canvas);
    view.observe(canvas);
    window.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      view.disconnect();
      window.removeEventListener("click", onClick);
    };
  }, [minSize, maxSize, particleDensity, particleColor, speed]);

  return (
    <div className={cn(className)}>
      <canvas ref={ref} aria-hidden className="pointer-events-none h-full w-full opacity-0 transition-opacity duration-1000" />
    </div>
  );
}
