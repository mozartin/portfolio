import React from "react";

const PAPER_NOISE = `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

/** Soft paper grain overlay for cream sections. */
export function PaperGrain({ opacity = 0.12, className = "" }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 mix-blend-multiply ${className}`}
      style={{ opacity, backgroundImage: PAPER_NOISE }}
      aria-hidden
    />
  );
}
