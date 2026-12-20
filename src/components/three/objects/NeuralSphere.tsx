"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { mulberry32, range } from "@/components/three/lib/random";
import {
  createDotTexture,
  createGlowTexture,
} from "@/components/three/lib/textures";
import { pointer } from "@/lib/pointer";
import type { QualityTier } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Palette
 * ------------------------------------------------------------------ */
const GOLD = "#D9A928";
const CHAMPAGNE = "#F8D77A";
const GLOW = "#FFC94A";
const WARM_WHITE = "#FFF6E2";

type Counts = { points: number; linkStep: number; linksPerNode: number };

const COUNT_BY_TIER: Record<QualityTier, Counts> = {
  low: { points: 150, linkStep: 8, linksPerNode: 2 },
  medium: { points: 280, linkStep: 5, linksPerNode: 2 },
  high: { points: 440, linkStep: 3, linksPerNode: 3 },
};

const LINK_DISTANCE = 0.42;
const SHELL_RADIUS = 1.34;

const RING_TILTS: [number, number, number][] = [
  [-1.15, 0.25, 0],
  [0.85, -0.4, 0.3],
  [-0.35, 1.1, -0.2],
];
const RING_RADII = [1.44, 1.58, 1.72];
const RING_SPEEDS = [0.42, -0.3, 0.24];

/* ------------------------------------------------------------------ *
 * Sub-assemblies
 * ------------------------------------------------------------------ */

/** Thin metallic orbital band with bright electrons travelling along it. */
function OrbitalRing({
  radius,
  tilt,
  speed,
  electrons,
}: {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  electrons: number;
}) {
  const group = useRef<THREE.Group>(null);
  const electronRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current) group.current.rotation.z += dt * speed;

    const time = state.clock.elapsedTime;
    electronRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const offset = (index / Math.max(electrons, 1)) * Math.PI * 2;
      const angle = time * speed * 4 + offset;
      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    });
  });

  return (
    <group rotation={tilt}>
      <group ref={group}>
        <mesh>
          <torusGeometry args={[radius, 0.008, 8, 128]} />
          <meshStandardMaterial
            color={GOLD}
            metalness={0.95}
            roughness={0.2}
            emissive={GLOW}
            emissiveIntensity={0.55}
            envMapIntensity={1.6}
          />
        </mesh>
      </group>

      {Array.from({ length: electrons }).map((_, index) => (
        <mesh
          key={index}
          ref={(node) => {
            electronRefs.current[index] = node;
          }}
        >
          <sphereGeometry args={[0.03, 14, 14]} />
          <meshBasicMaterial color={WARM_WHITE} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Main object
 * ------------------------------------------------------------------ */

/**
 * A futuristic neural intelligence sphere: a transparent glass shell holding a
 * deterministic cloud of gold nodes wired together, ringed by metallic orbital
 * bands. Everything is procedural — there is no model or texture to download.
 */
export function NeuralSphere({
  quality = "high",
  scale = 1,
  rings = 3,
  nodes = true,
}: {
  quality?: QualityTier;
  /** Overall size of the object. */
  scale?: number;
  /** Number of orbital rings (clamped to 1–3). */
  rings?: number;
  /** Toggle the inner node cloud / wiring. */
  nodes?: boolean;
}) {
  const root = useRef<THREE.Group>(null);
  const cloud = useRef<THREE.Group>(null);

  const dot = useMemo(() => createDotTexture(), []);
  const glow = useMemo(() => createGlowTexture(), []);
  useEffect(
    () => () => {
      dot.dispose();
      glow.dispose();
    },
    [dot, glow],
  );

  const { positions, links } = useMemo(() => {
    const counts = COUNT_BY_TIER[quality];
    const random = mulberry32(20260520);
    const golden = Math.PI * (3 - Math.sqrt(5));
    const vectors: THREE.Vector3[] = [];
    const pointArray = new Float32Array(counts.points * 3);

    for (let i = 0; i < counts.points; i += 1) {
      const y = 1 - (i / Math.max(counts.points - 1, 1)) * 2;
      const ringRadius = Math.sqrt(Math.max(1 - y * y, 0));
      const theta = golden * i;
      const jitter = range(random, 0.94, 1.02);

      const x = Math.cos(theta) * ringRadius * jitter;
      const vy = y * jitter;
      const z = Math.sin(theta) * ringRadius * jitter;

      vectors.push(new THREE.Vector3(x, vy, z));
      pointArray[i * 3] = x;
      pointArray[i * 3 + 1] = vy;
      pointArray[i * 3 + 2] = z;
    }

    const segments: number[] = [];
    const limit = LINK_DISTANCE * LINK_DISTANCE;
    for (let i = 0; i < vectors.length; i += counts.linkStep) {
      const a = vectors[i];
      let made = 0;
      for (let j = 0; j < vectors.length && made < counts.linksPerNode; j += 1) {
        if (j === i) continue;
        const b = vectors[j];
        if (a.distanceToSquared(b) <= limit) {
          segments.push(a.x, a.y, a.z, b.x, b.y, b.z);
          made += 1;
        }
      }
    }

    return { positions: pointArray, links: new Float32Array(segments) };
  }, [quality]);

  const ringSpecs = useMemo(() => {
    const count = Math.min(Math.max(rings, 1), 3);
    return RING_TILTS.slice(0, count).map((tilt, index) => ({
      tilt,
      radius: RING_RADII[index],
      speed: RING_SPEEDS[index],
      electrons: quality === "low" ? 1 : index === 0 ? 2 : 1,
    }));
  }, [rings, quality]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    if (root.current) {
      root.current.rotation.y += dt * 0.12;
      root.current.rotation.x = THREE.MathUtils.lerp(
        root.current.rotation.x,
        pointer.y * 0.14,
        Math.min(dt * 2, 1),
      );
      root.current.rotation.z = THREE.MathUtils.lerp(
        root.current.rotation.z,
        pointer.x * -0.06,
        Math.min(dt * 2, 1),
      );
      root.current.position.x = THREE.MathUtils.lerp(
        root.current.position.x,
        pointer.x * 0.12,
        Math.min(dt * 1.6, 1),
      );
    }

    if (cloud.current) {
      const breath = 1 + Math.sin(time * 0.5) * 0.02;
      cloud.current.scale.setScalar(breath);
    }
  });

  return (
    <group ref={root} scale={scale}>
      {/* Warm halo behind the sphere */}
      <sprite position={[0, 0, -0.9]} scale={[4.4, 4.4, 1]}>
        <spriteMaterial
          map={glow}
          color={GOLD}
          transparent
          opacity={0.42}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      {/* Transparent glass shell */}
      <mesh>
        <sphereGeometry args={[SHELL_RADIUS, quality === "low" ? 32 : 64, quality === "low" ? 32 : 64]} />
        {quality === "low" ? (
          <meshStandardMaterial
            color={GOLD}
            metalness={0.5}
            roughness={0.28}
            transparent
            opacity={0.16}
            emissive={GLOW}
            emissiveIntensity={0.6}
            envMapIntensity={1.2}
          />
        ) : (
          <meshPhysicalMaterial
            color={WARM_WHITE}
            metalness={0}
            roughness={0.06}
            transmission={0.9}
            thickness={1.2}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.06}
            transparent
            envMapIntensity={1.7}
          />
        )}
      </mesh>

      {/* Interconnected neural node cloud */}
      {nodes ? (
        <group ref={cloud}>
          <points frustumCulled={false}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial
              size={0.03}
              map={dot}
              color={CHAMPAGNE}
              transparent
              opacity={0.95}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
              sizeAttenuation
              toneMapped={false}
            />
          </points>

          {links.length ? (
            <lineSegments frustumCulled={false}>
              <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[links, 3]} />
              </bufferGeometry>
              <lineBasicMaterial
                color={GOLD}
                transparent
                opacity={0.3}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
                toneMapped={false}
              />
            </lineSegments>
          ) : null}
        </group>
      ) : null}

      {/* Metallic orbital rings */}
      {ringSpecs.map((ring, index) => (
        <OrbitalRing
          key={index}
          radius={ring.radius}
          tilt={ring.tilt}
          speed={ring.speed}
          electrons={ring.electrons}
        />
      ))}
    </group>
  );
}
