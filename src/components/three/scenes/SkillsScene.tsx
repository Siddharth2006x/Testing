"use client";

import { CanvasFrame } from "@/components/three/CanvasFrame";
import { CameraRig } from "@/components/three/objects/CameraRig";
import { NeuralSphere } from "@/components/three/objects/NeuralSphere";
import { ParticleField } from "@/components/three/objects/ParticleField";
import { SceneLights } from "@/components/three/objects/SceneLights";
import { cn, type QualityTier } from "@/lib/utils";

type Props = {
  quality: QualityTier;
  className?: string;
};

/**
 * Skills scene: a smaller neural sphere centred in a square-ish viewport,
 * ringed by ambient gold dust. It sits between the category cards on the
 * Skills page.
 */
export function SkillsScene({ quality, className }: Props) {
  const particleCount =
    quality === "low" ? 120 : quality === "medium" ? 320 : 620;

  return (
    <CanvasFrame
      quality={quality}
      className={cn("h-full w-full", className)}
      camera={{ position: [0, 0.2, 7.4], fov: 42 }}
      fallbackLabel="3D scene disabled"
    >
      <SceneLights quality={quality} tone="gold" />
      <CameraRig base={[0, 0.2, 7.4]} lookAt={[0, 0.1, 0]} intensity={0.42} />

      <ParticleField
        count={particleCount}
        bounds={[2.8, 8.5]}
        size={0.042}
        color="#F8D77A"
        opacity={0.58}
        speed={0.018}
        seed={48271}
      />

      <NeuralSphere quality={quality} scale={0.82} rings={3} />
    </CanvasFrame>
  );
}
