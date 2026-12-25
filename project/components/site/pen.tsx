import type React from "react";
import { cn } from "@/lib/utils";

/** Hand-drawn marks. Only for things a person has decided. */

type MarkProps = { className?: string; draw?: boolean };

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "pen-stroke",
};

/** Dash length in screen pixels: a little longer than the stroke ever gets. */
const len = (px: number) => ({ "--len": px }) as React.CSSProperties;

export function PenRing({ className, draw }: MarkProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 240 90"
      preserveAspectRatio="none"
      style={len(720)}
      className={cn("pointer-events-none overflow-visible", draw && "pen-draw", className)}
    >
      <path
        {...stroke}
        strokeWidth={3}
        vectorEffect="non-scaling-stroke"
        d="M205 17C160 1 66 2 27 24 -4 42 10 74 70 82c66 9 150 2 161-31C240 23 178 5 96 9"
      />
    </svg>
  );
}

export function PenTick({ className, draw }: MarkProps) {
  return (
    <svg aria-hidden viewBox="0 0 40 36" style={len(60)} className={cn("pointer-events-none overflow-visible", draw && "pen-draw", className)}>
      <path {...stroke} strokeWidth={4} d="M3 20c4 3 7 7 9 12C16 21 25 9 37 3" />
    </svg>
  );
}

export function PenStrike({ className, draw }: MarkProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 300 200"
      preserveAspectRatio="none"
      style={len(720)}
      className={cn("pointer-events-none overflow-visible", draw && "pen-draw", className)}
    >
      <path {...stroke} strokeWidth={3} vectorEffect="non-scaling-stroke" d="M12 24C90 70 200 130 290 182" />
      <path {...stroke} strokeWidth={3} vectorEffect="non-scaling-stroke" d="M286 14C200 72 96 140 10 188" />
    </svg>
  );
}
