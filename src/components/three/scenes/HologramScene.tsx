"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { CanvasFrame } from "@/components/three/CanvasFrame";
import {
  createGlowTexture,
  createHologramTexture,
} from "@/components/three/lib/textures";
import { CameraRig } from "@/components/three/objects/CameraRig";
import { ParticleField } from "@/components/three/objects/ParticleField";
import { SceneLights } from "@/components/three/objects/SceneLights";
import { pointer } from "@/lib/pointer";
import { cn, type QualityTier } from "@/lib/utils";

/**
 * A floating holographic display. The screen artwork is drawn on a canvas and
 * contains no real data — it is decorative, which the section copy states.
 */
function HoloDevice({ quality }: { quality: QualityTier }) {
  const root = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Group>(null);

  const screenTexture = useMemo(
    () =>
      createHologramTexture(
        quality === "low" ? 512 : 1024,
        quality === "low" ? 320 : 640,
      ),
    [quality],
  );
  const glow = useMemo(() => createGlowTexture(), []);

  useEffect(
    () => () => {
      screenTexture.dispose();
      glow.dispose();
    },
    [screenTexture, glow],
  );

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    if (root.current) {
      root.current.rotation.y = THREE.MathUtils.lerp(
        root.current.rotation.y,
        pointer.x * 0.34,
        Math.min(dt * 2.1, 1),
      );
      root.current.rotation.x = THREE.MathUtils.lerp(
        root.current.rotation.x,
        -pointer.y * 0.16,
        Math.min(dt * 2.1, 1),
      );
      root.current.position.y = Math.sin(time * 0.6) * 0.07;
    }

    if (core.current) {
      core.current.rotation.y += dt * 0.5;
      core.current.rotation.x += dt * 0.24;
    }

    if (ring.current) ring.current.rotation.z += dt * 0.22;
  });

  return (
    <group ref={root}>
      <group rotation={[-0.1, 0, 0]}>
        {/* Pedestal */}
        <mesh position={[0, -1.62, 0]}>
          <cylinderGeometry args={[1.02, 1.16, 0.14, 64]} />
          <meshStandardMaterial
            color="#0b1730"
            metalness={0.95}
            roughness={0.28}
            envMapIntensity={1.25}
          />
        </mesh>
        <mesh position={[0, -1.53, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.9, 0.98, 96]} />
          <meshBasicMaterial
            color="#59c8ff"
            transparent
            opacity={0.6}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Projection beam */}
        <mesh position={[0, -0.72, 0]}>
          <cylinderGeometry args={[0.5, 0.86, 1.55, 40, 1, true]} />
          <meshBasicMaterial
            color="#2f7bff"
            transparent
            opacity={0.12}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>

        {/* Floating screen assembly */}
        <group position={[0, 0.28, 0]}>
          {/* Housing */}
          <mesh>
            <boxGeometry args={[2.64, 1.7, 0.075]} />
            <meshStandardMaterial
              color="#0a1730"
              metalness={0.92}
              roughness={0.24}
              envMapIntensity={1.4}
            />
          </mesh>

          {/* Screen artwork */}
          <mesh position={[0, 0, 0.044]}>
            <planeGeometry args={[2.52, 1.58]} />
            <meshBasicMaterial
              map={screenTexture}
              toneMapped={false}
              transparent
              opacity={0.98}
            />
          </mesh>

          {/* Emissive inner border */}
          <mesh position={[0, 0, 0.03]}>
            <planeGeometry args={[2.6, 1.66]} />
            <meshBasicMaterial
              color="#38e1ff"
              transparent
              opacity={0.16}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>

          {/* Glass sheen over the panel */}
          {quality === "high" ? (
            <mesh position={[0, 0, 0.09]}>
              <planeGeometry args={[2.52, 1.58]} />
              <meshPhysicalMaterial
                color="#dceaff"
                metalness={0}
                roughness={0.04}
                transmission={0.95}
                thickness={0.35}
                ior={1.42}
                transparent
                opacity={0.65}
                envMapIntensity={1.8}
              />
            </mesh>
          ) : null}

          {/* Backlight */}
          <sprite position={[0, 0, -0.5]} scale={[4.6, 3.4, 1]}>
            <spriteMaterial
              map={glow}
              color="#4a8dff"
              transparent
              opacity={0.42}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              toneMapped={false}
            />
          </sprite>
        </group>

        {/* Hologram core floating above the screen */}
        <mesh ref={core} position={[0, 1.62, 0]}>
          <icosahedronGeometry args={[0.36, 1]} />
          <meshBasicMaterial
            color="#7fd4ff"
            wireframe
            transparent
            opacity={0.75}
            toneMapped={false}
          />
        </mesh>

        <group ref={ring} position={[0, 1.62, 0]}>
          <mesh rotation={[-1.2, 0.2, 0]}>
            <torusGeometry args={[0.62, 0.006, 8, 96]} />
            <meshBasicMaterial
              color="#38e1ff"
              transparent
              opacity={0.7}
              toneMapped={false}
            />
          </mesh>
          <mesh rotation={[0.9, -0.4, 0.4]}>
            <torusGeometry args={[0.78, 0.005, 8, 96]} />
            <meshBasicMaterial
              color="#7fb2ff"
              transparent
              opacity={0.5}
              toneMapped={false}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function HologramScene({
  quality,
  className,
}: {
  quality: QualityTier;
  className?: string;
}) {
  const particleCount = quality === "low" ? 120 : quality === "medium" ? 300 : 560;

  return (
    <CanvasFrame
      quality={quality}
      className={cn("h-full w-full", className)}
      camera={{ position: [0, 0.3, 6.6], fov: 40 }}
      fallbackLabel="3D scene disabled"
    >
      <SceneLights quality={quality} tone="cyan" />
      <CameraRig base={[0, 0.3, 6.6]} lookAt={[0, 0.1, 0]} intensity={0.42} />
      <ParticleField
        count={particleCount}
        bounds={[2.6, 8.5]}
        size={0.045}
        opacity={0.6}
        speed={0.02}
        seed={771133}
      />
      <HoloDevice quality={quality} />
    </CanvasFrame>
  );
}
