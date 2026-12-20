/*
 * Deliberately NOT a client module.
 *
 * The pure helpers below — `cn` above all — are called by Server Components
 * (Section, GlassCard, SectionHeading, TechTile, PageHeader) during
 * pre-rendering. Marking this file "use client" would turn every export into a
 * client reference and make those calls throw on the server. React hooks live
 * in `@/lib/hooks`, which carries its own client boundary.
 */

/**
 * Minimal className joiner. Avoids pulling an extra dependency for a
 * one-line utility.
 */
export function cn(
  ...classes: (string | false | null | undefined)[]
): string {
  return classes.filter(Boolean).join(" ");
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Linear interpolation used by the 3D scenes for damped motion. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export function isBrowser(): boolean {
  return typeof window !== "undefined";
}

/** True when the visitor asked the OS to reduce motion. */
export function prefersReducedMotion(): boolean {
  if (!isBrowser() || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Device capability tier used to scale 3D complexity, particle counts and
 * pixel ratio. Never renders the heavy experience on low-end hardware.
 */
export type QualityTier = "low" | "medium" | "high";
