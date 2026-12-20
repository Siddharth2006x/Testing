"use client";

import { CanvasFrame } from "@/components/three/CanvasFrame";
import { CameraRig } from "@/components/three/objects/CameraRig";
import { GlassArtifact } from "@/components/three/objects/GlassArtifact";
import { ParticleField } from "@/components/three/objects/ParticleField";
import { SceneLights } from "@/components/three/objects/SceneLights";
import { cn, type QualityTier } from "@/lib/utils";

type Props = {
  quality: QualityTier;
  className?: string;
};

/**
 * Artifact scene: the golden glass display case floating in a drifting field of
 * gold particles. Used where a crafted "showcase" moment is needed.
 */
export function ArtifactScene({ quality, className }: Props) {
  const particleCount =
    quality === "low" ? 120 : quality === "medium" ? 300 : 560;

  return (
    <CanvasFrame
      quality={quality}
      className={cn("h-full w-full", className)}
      camera={{ position: [0, 0.3, 6.4], fov: 40 }}
      fallbackLabel="3D scene disabled"
    >
      <SceneLights quality={quality} tone="gold" />
      <CameraRig base={[0, 0.3, 6.4]} lookAt={[0, 0.1, 0]} intensity={0.42} />

      <ParticleField
        count={particleCount}
        bounds={[2.8, 8.5]}
        size={0.044}
        color="#F8D77A"
        opacity={0.6}
        speed={0.018}
        seed={913377}
      />

      <GlassArtifact quality={quality} scale={1.05} />
    </CanvasFrame>
  );
}
