"use client";

import { Environment, Lightformer } from "@react-three/drei";

import type { QualityTier } from "@/lib/utils";

/**
 * Scene lighting — cinematic and warm.
 *
 * A warm key light, a cool counterpoint fill and a bright warm rim from behind
 * give every gold surface a metallic read. The environment map is generated
 * procedurally from `<Lightformer>` panels instead of loading an HDRI file, so
 * there is no external asset request. `frames={1}` bakes it once — the camera
 * stays roughly static.
 */
export function SceneLights({
  quality = "high",
  tone = "gold",
}: {
  quality?: QualityTier;
  tone?: "gold" | "amber" | "champagne";
}) {
  const resolution = quality === "high" ? 256 : quality === "medium" ? 128 : 64;

  const key =
    tone === "amber" ? "#FFC94A" : tone === "champagne" ? "#F8D77A" : "#D9A928";

  return (
    <>
      <ambientLight intensity={0.32} color="#FFE9B8" />
      <hemisphereLight intensity={0.3} color="#FFD98A" groundColor="#050505" />
      <directionalLight position={[5, 7, 5]} intensity={1.35} color="#FFE7B0" />

      {/* Warm key */}
      <pointLight
        position={[-3.6, 1.6, 2.6]}
        intensity={26}
        distance={18}
        decay={2}
        color={key}
      />
      {/* Cool fill — a restrained counterpoint to the gold */}
      <pointLight
        position={[3.6, -1.2, 2.4]}
        intensity={9}
        distance={18}
        decay={2}
        color="#8FB4FF"
      />
      {/* Bright warm rim from behind */}
      <spotLight
        position={[0, 4.8, -5.2]}
        angle={0.7}
        penumbra={1}
        intensity={46}
        distance={26}
        decay={2}
        color="#F8D77A"
      />

      <Environment resolution={resolution} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.6}
          color={key}
          position={[-5, 2.5, -4]}
          scale={[8, 8, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#8FB4FF"
          position={[5, -2, -3]}
          scale={[7, 7, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={2.2}
          color="#FFF6E2"
          position={[0, 6, 2]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#F8D77A"
          position={[0, -6, -2]}
          scale={[10, 4, 1]}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}
