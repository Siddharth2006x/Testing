"use client";

import dynamic from "next/dynamic";

import { useQualityTier } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/**
 * The four procedural scenes, code-split so three.js never enters the initial
 * bundle. `ssr: false` is deliberate — the canvases have nothing meaningful to
 * render on the server, and the static export should not carry a dead tree of
 * WebGL nodes in the HTML.
 */
const scenes = {
  hero: dynamic(
    () => import("@/components/three/scenes/HeroScene").then((m) => m.HeroScene),
    { ssr: false },
  ),
  skills: dynamic(
    () =>
      import("@/components/three/scenes/SkillsScene").then((m) => m.SkillsScene),
    { ssr: false },
  ),
  artifact: dynamic(
    () =>
      import("@/components/three/scenes/ArtifactScene").then((m) => m.ArtifactScene),
    { ssr: false },
  ),
  envelope: dynamic(
    () =>
      import("@/components/three/scenes/EnvelopeScene").then((m) => m.EnvelopeScene),
    { ssr: false },
  ),
} as const;

export type SceneName = keyof typeof scenes;

type Props = {
  name: SceneName;
  className?: string;
};

/**
 * Mounts a scene behind a warm ambient halo.
 *
 * The halo is painted immediately so the layout never flashes empty while the
 * JavaScript chunk downloads, and it stays behind the honest `SceneFallback`
 * that `CanvasFrame` renders when WebGL is unavailable or the visitor asked
 * for reduced motion.
 */
export function Scene({ name, className }: Props) {
  const quality = useQualityTier();
  const Component = scenes[name];

  return (
    <div className={cn("relative isolate", className)}>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 grid place-items-center"
      >
        <span className="size-1/2 rounded-full bg-gold/14 blur-[70px]" />
        <span className="absolute size-1/3 rounded-full bg-gold-glow/10 blur-[60px]" />
      </span>

      <Component quality={quality} className="h-full w-full" />
    </div>
  );
}
