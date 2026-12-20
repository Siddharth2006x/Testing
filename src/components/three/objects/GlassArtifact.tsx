"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { createGlowTexture } from "@/components/three/lib/textures";
import { pointer } from "@/lib/pointer";
import type { QualityTier } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Palette
 * ------------------------------------------------------------------ */
const GOLD = "#D9A928";
const CHAMPAGNE = "#F8D77A";
const GLOW = "#FFC94A";
const WARM_WHITE = "#FFF6E2";

const CASE_SIZE = 1.6;

/**
 * A golden glass display case holding a metallic neural sculpture. The case is
 * a real transmission material with lit gold edges; the interior is a smooth
 * metal blob with an emissive core. Fully procedural.
 */
export function GlassArtifact({
  quality = "high",
  scale = 1,
}: {
  quality?: QualityTier;
  /** Overall size of the object. */
  scale?: number;
}) {
  const root = useRef<THREE.Group>(null);
  const sculpture = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  const glow = useMemo(() => createGlowTexture(), []);
  const caseGeometry = useMemo(
    () => new THREE.BoxGeometry(CASE_SIZE, CASE_SIZE, CASE_SIZE),
    [],
  );
  useEffect(
    () => () => {
      glow.dispose();
      caseGeometry.dispose();
    },
    [glow, caseGeometry],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    if (root.current) {
      root.current.rotation.y += dt * 0.16;
      root.current.rotation.x = THREE.MathUtils.lerp(
        root.current.rotation.x,
        -pointer.y * 0.12,
        Math.min(dt * 2, 1),
      );
      root.current.rotation.z = THREE.MathUtils.lerp(
        root.current.rotation.z,
        pointer.x * 0.06,
        Math.min(dt * 2, 1),
      );
      root.current.position.y = Math.sin(time * 0.55) * 0.09;
      root.current.position.x = THREE.MathUtils.lerp(
        root.current.position.x,
        pointer.x * 0.12,
        Math.min(dt * 1.6, 1),
      );
    }

    if (sculpture.current) {
      sculpture.current.rotation.y -= dt * 0.4;
      sculpture.current.rotation.x += dt * 0.22;
    }

    if (core.current) {
      core.current.rotation.y += dt * 0.8;
      core.current.rotation.z += dt * 0.5;
    }
  });

  return (
    <group ref={root} scale={scale}>
      {/* Transparent glass case */}
      <mesh geometry={caseGeometry}>
        {quality === "low" ? (
          <meshStandardMaterial
            color={GOLD}
            metalness={0.4}
            roughness={0.24}
            transparent
            opacity={0.18}
            emissive={GLOW}
            emissiveIntensity={0.5}
            envMapIntensity={1.2}
          />
        ) : (
          <meshPhysicalMaterial
            color={WARM_WHITE}
            metalness={0}
            roughness={0.05}
            transmission={0.92}
            thickness={0.5}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.05}
            transparent
            envMapIntensity={1.8}
          />
        )}
      </mesh>

      {/* Crisp gold edges so the cube reads as glass with lit corners */}
      <lineSegments>
        <edgesGeometry args={[caseGeometry]} />
        <lineBasicMaterial color={GOLD} transparent opacity={0.85} toneMapped={false} />
      </lineSegments>

      {/* Warm interior halo */}
      <sprite position={[0, 0, -0.2]} scale={[3, 3, 1]}>
        <spriteMaterial
          map={glow}
          color={GLOW}
          transparent
          opacity={0.32}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      {/* Golden neural sculpture */}
      <group ref={sculpture}>
        <mesh>
          <icosahedronGeometry args={[0.42, quality === "low" ? 0 : 1]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={1}
            roughness={0.18}
            emissive={GLOW}
            emissiveIntensity={0.45}
            envMapIntensity={1.7}
          />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.52, 1]} />
          <meshBasicMaterial
            color={GOLD}
            wireframe
            transparent
            opacity={0.22}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* Emissive inner core */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.2, 0]} />
        <meshBasicMaterial color={CHAMPAGNE} toneMapped={false} />
      </mesh>
    </group>
  );
}
