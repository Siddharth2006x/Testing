"use client";

import { useEffect, useRef, useState } from "react";

const BOOT_LINES = [
  "initialising neural core",
  "loading spatial environment",
  "calibrating render pipeline",
  "ready",
];

const WORDMARK = "SIDDHARTH";

/**
 * Short cinematic boot overlay: the monogram resolves, the wordmark reveals
 * letter by letter, then the whole layer dissolves into the homepage.
 *
 * It always resolves — a hard timeout guarantees the page is never left behind
 * the loader, even if something goes wrong.
 */
export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [hidden, setHidden] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const completed = useRef(false);

  // Kick the reveal on the first painted frame so the transitions run.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const start = performance.now();
    const duration = 1300;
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
        window.setTimeout(finish, 340);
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
      className="fixed inset-0 z-[200] flex items-center justify-center overflow-hidden bg-obsidian transition-opacity duration-700 ease-out"
      style={{
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? "none" : "auto",
        visibility: hidden ? "hidden" : "visible",
        transitionDelay: hidden ? "120ms" : "0ms",
      }}
    >
      {/* Light behind the glass */}
      <div
        aria-hidden
        className="aurora pointer-events-none absolute inset-0 opacity-60 blur-[60px]"
      />

      <div
        className="relative flex w-[min(24rem,82vw)] flex-col items-center gap-7 transition-all duration-700 ease-out"
        style={{
          opacity: revealed ? 1 : 0,
          transform: revealed ? "translateY(0) scale(1)" : "translateY(10px) scale(0.98)",
        }}
      >
        {/* Monogram */}
        <div className="relative grid size-24 place-items-center">
          <span className="absolute inset-0 rounded-full border border-gold/12" />
          <span className="animate-spin-slow absolute inset-0 rounded-full border-t-2 border-gold/80" />
          <span className="animate-pulse-glow absolute inset-3 rounded-full bg-gold/30 blur-xl" />
          <span
            className="glass-metal grid size-16 place-items-center rounded-3xl transition-all duration-700 ease-out"
            style={{
              opacity: revealed ? 1 : 0,
              transform: revealed ? "scale(1)" : "scale(0.84)",
              filter: revealed ? "blur(0px)" : "blur(6px)",
            }}
          >
            <span className="font-serif relative text-2xl leading-none font-semibold text-gold-light">
              S
            </span>
          </span>
        </div>

        {/* Wordmark reveal */}
        <span
          aria-hidden
          className="font-display flex text-[0.82rem] font-semibold tracking-[0.5em] text-white uppercase"
        >
          {WORDMARK.split("").map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="transition-all duration-500 ease-out"
              style={{
                opacity: revealed ? 1 : 0,
                transform: revealed ? "translateY(0)" : "translateY(8px)",
                transitionDelay: `${140 + index * 45}ms`,
              }}
            >
              {letter}
            </span>
          ))}
        </span>

        {/* Progress */}
        <div className="w-full space-y-2.5">
          <div className="flex items-center justify-between font-mono text-[0.65rem] tracking-[0.22em] text-muted uppercase">
            <span>{BOOT_LINES[lineIndex]}</span>
            <span className="text-gold-light">{progress}%</span>
          </div>
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/8">
            <div
              className="h-full rounded-full bg-linear-to-r from-gold-deep via-gold to-gold-light transition-[width] duration-200 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <p className="font-serif text-[0.95rem] tracking-[0.06em] text-gradient-soft">
          Beyond The Code.
        </p>
      </div>
    </div>
  );
}
