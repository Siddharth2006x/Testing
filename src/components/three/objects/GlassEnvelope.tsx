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

const HALF_W = 1.1;
const HALF_H = 0.75;

/** A flat triangular mesh built from absolute XY points on the z=0 plane. */
function triangle(points: [number, number][]) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();
  return new THREE.ShapeGeometry(shape);
}

/** Shared translucent glass material, with a cheap fallback for low tier. */
function GlassMaterial({ quality }: { quality: QualityTier }) {
  if (quality === "low") {
    return (
      <meshStandardMaterial
        color={GOLD}
        metalness={0.4}
        roughness={0.24}
        transparent
        opacity={0.22}
        emissive={GLOW}
        emissiveIntensity={0.5}
        envMapIntensity={1.2}
        side={THREE.DoubleSide}
      />
    );
  }
  return (
    <meshPhysicalMaterial
      color={WARM_WHITE}
      metalness={0}
      roughness={0.05}
      transmission={0.92}
      thickness={0.4}
      ior={1.45}
      clearcoat={1}
      clearcoatRoughness={0.06}
      transparent
      envMapIntensity={1.8}
      side={THREE.DoubleSide}
    />
  );
}

/**
 * A folded crystal envelope assembled from thin glass panels. A golden light
 * seam traces the folds and a warm halo sits behind the whole object.
 */
export function GlassEnvelope({
  quality = "high",
  scale = 1,
}: {
  quality?: QualityTier;
  /** Overall size of the object. */
  scale?: number;
}) {
  const root = useRef<THREE.Group>(null);

  const glow = useMemo(() => createGlowTexture(), []);

  const geos = useMemo(() => {
    const back = new THREE.BoxGeometry(HALF_W * 2, HALF_H * 2, 0.05);
    const leftFlap = triangle([
      [0, -HALF_H],
      [0, HALF_H],
      [HALF_W, 0],
    ]);
    const rightFlap = triangle([
      [0, -HALF_H],
      [0, HALF_H],
      [-HALF_W, 0],
    ]);
    const topFlap = triangle([
      [-HALF_W, 0],
      [HALF_W, 0],
      [0, -HALF_H],
    ]);
    const vLeft = triangle([
      [-HALF_W, HALF_H],
      [0, -0.15],
      [0, HALF_H],
    ]);
    const vRight = triangle([
      [HALF_W, HALF_H],
      [0, -0.15],
      [0, HALF_H],
    ]);
    return { back, leftFlap, rightFlap, topFlap, vLeft, vRight };
  }, []);

  const seam = useMemo(() => {
    const pts: number[] = [];
    const push = (
      ax: number,
      ay: number,
      az: number,
      bx: number,
      by: number,
      bz: number,
    ) => pts.push(ax, ay, az, bx, by, bz);

    // Outer frame.
    push(-HALF_W, HALF_H, 0.04, HALF_W, HALF_H, 0.04);
    push(HALF_W, HALF_H, 0.04, HALF_W, -HALF_H, 0.04);
    push(HALF_W, -HALF_H, 0.04, -HALF_W, -HALF_H, 0.04);
    push(-HALF_W, -HALF_H, 0.04, -HALF_W, HALF_H, 0.04);
    // Front V-fold.
    push(-HALF_W, HALF_H, 0.09, 0, -0.15, 0.09);
    push(0, -0.15, 0.09, HALF_W, HALF_H, 0.09);

    return new Float32Array(pts);
  }, []);

  useEffect(() => {
    return () => {
      glow.dispose();
      Object.values(geos).forEach((geometry) => geometry.dispose());
    };
  }, [glow, geos]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;
    if (!root.current) return;

    root.current.rotation.y = THREE.MathUtils.lerp(
      root.current.rotation.y,
      pointer.x * 0.28,
      Math.min(dt * 2, 1),
    );
    root.current.rotation.x = THREE.MathUtils.lerp(
      root.current.rotation.x,
      -pointer.y * 0.16,
      Math.min(dt * 2, 1),
    );
    root.current.position.y = Math.sin(time * 0.6) * 0.08;
  });

  return (
    <group ref={root} scale={scale}>
      <group rotation={[-0.08, 0, 0]}>
        {/* Back panel */}
        <mesh geometry={geos.back} position={[0, 0, -0.05]}>
          <GlassMaterial quality={quality} />
        </mesh>

        {/* Side flaps */}
        <group position={[-HALF_W, 0, 0]}>
          <mesh geometry={geos.leftFlap}>
            <GlassMaterial quality={quality} />
          </mesh>
        </group>
        <group position={[HALF_W, 0, 0]}>
          <mesh geometry={geos.rightFlap}>
            <GlassMaterial quality={quality} />
          </mesh>
        </group>

        {/* Top flap, folded slightly forward */}
        <group position={[0, HALF_H, 0]} rotation={[-0.2, 0, 0]}>
          <mesh geometry={geos.topFlap}>
            <GlassMaterial quality={quality} />
          </mesh>
        </group>

        {/* Front V-fold */}
        <mesh geometry={geos.vLeft} position={[0, 0, 0.07]}>
          <GlassMaterial quality={quality} />
        </mesh>
        <mesh geometry={geos.vRight} position={[0, 0, 0.07]}>
          <GlassMaterial quality={quality} />
        </mesh>

        {/* Golden light seam along the folds */}
        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[seam, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color={GOLD}
            transparent
            opacity={0.55}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </lineSegments>
      </group>

      {/* Warm halo behind the envelope */}
      <sprite position={[0, 0, -0.9]} scale={[4.2, 3.6, 1]}>
        <spriteMaterial
          map={glow}
          color={CHAMPAGNE}
          transparent
          opacity={0.38}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
    </group>
  );
}
