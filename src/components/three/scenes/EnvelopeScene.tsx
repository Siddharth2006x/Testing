"use client";

import { CanvasFrame } from "@/components/three/CanvasFrame";
import { CameraRig } from "@/components/three/objects/CameraRig";
import { GlassEnvelope } from "@/components/three/objects/GlassEnvelope";
import { ParticleField } from "@/components/three/objects/ParticleField";
import { SceneLights } from "@/components/three/objects/SceneLights";
import { cn, type QualityTier } from "@/lib/utils";

type Props = {
  quality: QualityTier;
  className?: string;
};

/**
 * Envelope scene: a folded crystal envelope floating in soft gold dust. Used on
 * the Contact page as a warm, tactile focal point.
 */
export function EnvelopeScene({ quality, className }: Props) {
  const particleCount =
    quality === "low" ? 110 : quality === "medium" ? 280 : 520;

  return (
    <CanvasFrame
      quality={quality}
      className={cn("h-full w-full", className)}
      camera={{ position: [0, 0.2, 6.6], fov: 40 }}
      fallbackLabel="3D scene disabled"
    >
      <SceneLights quality={quality} tone="champagne" />
      <CameraRig base={[0, 0.2, 6.6]} lookAt={[0, 0.05, 0]} intensity={0.42} />

      <ParticleField
        count={particleCount}
        bounds={[2.8, 8]}
        size={0.042}
        color="#FFC94A"
        opacity={0.55}
        speed={0.016}
        seed={161803}
      />

      <GlassEnvelope quality={quality} scale={1.12} />
    </CanvasFrame>
  );
}
