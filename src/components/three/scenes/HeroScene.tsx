"use client";

import { CanvasFrame } from "@/components/three/CanvasFrame";
import { CameraRig } from "@/components/three/objects/CameraRig";
import { NeuralNetworkField } from "@/components/three/objects/NeuralNetworkField";
import { NeuralSphere } from "@/components/three/objects/NeuralSphere";
import { ParticleField } from "@/components/three/objects/ParticleField";
import { SceneLights } from "@/components/three/objects/SceneLights";
import { useMediaQuery } from "@/lib/hooks";
import { cn, type QualityTier } from "@/lib/utils";

type Props = {
  quality: QualityTier;
  className?: string;
};

/**
 * The hero scene: the signature neural intelligence sphere suspended in a field
 * of drifting gold particles, with a faint node network in the far background.
 * Everything is generated at runtime — there are no 3D assets.
 */
export function HeroScene({ quality, className }: Props) {
  // On large screens the copy occupies the left half, so the sphere is nudged
  // right; on small screens it sits centred and slightly smaller.
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const offset: [number, number, number] = isDesktop
    ? [1.55, -0.1, 0]
    : [0, 0.15, 0];

  const nodeCount = quality === "low" ? 42 : quality === "medium" ? 74 : 116;
  const particleCount =
    quality === "low" ? 160 : quality === "medium" ? 420 : 820;

  return (
    <CanvasFrame
      quality={quality}
      className={cn("h-full w-full", className)}
      camera={{ position: [0, 0.55, 7.6], fov: 38 }}
      fallbackLabel="3D scene disabled"
    >
      <SceneLights quality={quality} tone="gold" />
      <CameraRig
        base={[0, 0.55, 7.6]}
        lookAt={[isDesktop ? 1.1 : 0, 0.25, 0]}
        intensity={0.55}
        scrollDepth={1.15}
      />

      <ParticleField
        count={particleCount}
        bounds={[3.8, 12.5]}
        size={quality === "low" ? 0.062 : 0.046}
        color="#F8D77A"
        opacity={0.68}
        speed={0.016}
        seed={20240119}
      />

      <NeuralNetworkField
        nodes={nodeCount}
        innerRadius={3.6}
        outerRadius={11.5}
        linkDistance={2.3}
        maxLinks={quality === "low" ? 120 : 250}
        color="#D9A928"
        nodeSize={quality === "low" ? 0.085 : 0.07}
        linkOpacity={0.16}
        spin={0.011}
        seed={5150}
      />

      <group position={offset} scale={isDesktop ? 1.06 : 0.9}>
        <NeuralSphere quality={quality} />
      </group>
    </CanvasFrame>
  );
}
