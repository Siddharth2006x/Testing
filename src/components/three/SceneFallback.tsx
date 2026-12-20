import { cn } from "@/lib/utils";

/**
 * Static, CSS-only stand-in used when WebGL is unavailable (or disabled) and as
 * the loading placeholder before a canvas mounts. All page content stays
 * readable — the 3D layer is always decorative.
 */
export function SceneFallback({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex h-full w-full items-center justify-center",
        className,
      )}
      aria-hidden
    >
      <div className="relative grid size-[min(58vmin,26rem)] place-items-center">
        <span className="animate-pulse-glow absolute inset-0 rounded-full bg-electric/20 blur-3xl" />
        <span className="absolute inset-[12%] rounded-full border border-cyan/20" />
        <span className="absolute inset-[22%] rounded-full border border-electric/20" />
        <span className="absolute inset-[32%] rounded-full border border-white/10" />
        <span className="absolute inset-[8%] animate-spin-slow rounded-full border-t-2 border-cyan/45" />
        <span className="absolute inset-[18%] rounded-full border-b-2 border-electric/40" />

        <span className="glass-strong grid size-[38%] place-items-center rounded-3xl">
          <span className="font-display text-gradient text-3xl font-bold sm:text-4xl">
            AI
          </span>
        </span>

        {label ? (
          <span className="absolute -bottom-2 font-mono text-[0.6rem] tracking-[0.28em] text-muted/70 uppercase">
            {label}
          </span>
        ) : null}
      </div>
    </div>
  );
}
