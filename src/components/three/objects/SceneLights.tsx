"use client";

import { Environment, Lightformer } from "@react-three/drei";

import type { QualityTier } from "@/lib/utils";

/**
 * Scene lighting.
 *
 * The environment map is generated procedurally from `<Lightformer>` panels
 * instead of loading an HDRI file, so there is no external asset request.
 * `frames={1}` bakes it once — the camera stays roughly static.
 */
export function SceneLights({
  quality = "high",
  tone = "blue",
}: {
  quality?: QualityTier;
  tone?: "blue" | "cyan" | "violet";
}) {
  const resolution = quality === "high" ? 256 : quality === "medium" ? 128 : 64;

  const key = tone === "cyan" ? "#38e1ff" : tone === "violet" ? "#7c8cff" : "#3b82f6";

  return (
    <>
      <ambientLight intensity={0.55} color="#8fb7ff" />
      <hemisphereLight intensity={0.35} color="#a9ccff" groundColor="#02040b" />
      <directionalLight position={[5, 7, 5]} intensity={1.5} color="#d7e8ff" />
      <pointLight
        position={[-3.6, 1.6, 2.6]}
        intensity={26}
        distance={16}
        decay={2}
        color={key}
      />
      <pointLight
        position={[3.4, -1.4, 3]}
        intensity={20}
        distance={16}
        decay={2}
        color="#38e1ff"
      />
      <spotLight
        position={[0, 6.5, 2.5]}
        angle={0.62}
        penumbra={1}
        intensity={38}
        distance={22}
        decay={2}
        color="#7fb2ff"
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
          intensity={1.9}
          color="#38e1ff"
          position={[5, -2, -3]}
          scale={[7, 7, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="circle"
          intensity={2.2}
          color="#dfeaff"
          position={[0, 6, 2]}
          scale={[5, 5, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#ffffff"
          position={[0, -6, -2]}
          scale={[10, 4, 1]}
          target={[0, 0, 0]}
        />
      </Environment>
    </>
  );
}
