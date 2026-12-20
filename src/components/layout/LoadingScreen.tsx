"use client";

import { useEffect, useRef, useState } from "react";

const BOOT_LINES = [
  "initialising neural core",
  "loading spatial environment",
  "calibrating render pipeline",
  "ready",
];

/**
 * Short cinematic boot overlay. It always resolves — a hard timeout guarantees
 * the page is never left behind the loader, even if something goes wrong.
 */
export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const completed = useRef(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;
    let frame = 0;

    const finish = () => {
      if (completed.current) return;
      completed.current = true;
      setProgress(100);
      setHidden(true);
      onComplete();
    };

    const tick = (now: number) => {
      const ratio = Math.min((now - start) / duration, 1);
      // ease-out for a natural settle
      setProgress(Math.round((1 - Math.pow(1 - ratio, 3)) * 100));
      if (ratio < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        window.setTimeout(finish, 320);
      }
    };

    frame = requestAnimationFrame(tick);
    const safety = window.setTimeout(finish, 2600);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(safety);
    };
  }, [onComplete]);

  useEffect(() => {
    if (!hidden) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
    document.body.style.overflow = "";
  }, [hidden]);

  const lineIndex = Math.min(
    BOOT_LINES.length - 1,
    Math.floor((progress / 100) * BOOT_LINES.length),
  );

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-void transition-opacity duration-700"
      style={{
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? "none" : "auto",
        visibility: hidden ? "hidden" : "visible",
        transitionDelay: hidden ? "120ms" : "0ms",
      }}
    >
      <div className="flex w-[min(22rem,80vw)] flex-col items-center gap-6">
        <div className="relative flex size-24 items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-cyan/25" />
          <span className="absolute inset-0 animate-spin-slow rounded-full border-t-2 border-cyan/70" />
          <span className="animate-pulse-glow absolute inset-4 rounded-full bg-electric/30 blur-xl" />
          <span className="font-display text-xl font-semibold tracking-[0.2em] text-gradient">
            AI
          </span>
        </div>

        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.22em] text-muted uppercase">
            <span>{BOOT_LINES[lineIndex]}</span>
            <span className="text-cyan">{progress}%</span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/8">
            <div
              className="h-full rounded-full bg-linear-to-r from-electric via-electric-soft to-cyan transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <p className="font-mono text-[0.6rem] tracking-[0.3em] text-muted/60 uppercase">
          Engineering Intelligence
        </p>
      </div>
    </div>
  );
}
