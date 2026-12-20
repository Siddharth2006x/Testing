"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { mulberry32, range } from "@/components/three/lib/random";
import { createDotTexture, createGlowTexture } from "@/components/three/lib/textures";
import { pointer } from "@/lib/pointer";
import type { QualityTier } from "@/lib/utils";

type Counts = { points: number; linkStep: number; linksPerNode: number };

const COUNT_BY_TIER: Record<QualityTier, Counts> = {
  low: { points: 150, linkStep: 8, linksPerNode: 2 },
  medium: { points: 280, linkStep: 5, linksPerNode: 2 },
  high: { points: 440, linkStep: 3, linksPerNode: 3 },
};

const LINK_DISTANCE = 0.42;

/**
 * A single point on the cerebral surface.
 *
 * Built from an evenly distributed fibonacci sphere, then deformed twice: a
 * longitudinal fissure pinches the mid-sagittal plane into two hemispheres and
 * a pair of sine terms rumbles the surface into cortical folds. Everything is
 * deterministic, so the form is identical on every render.
 */
function brainPoint(
  index: number,
  total: number,
  random: () => number,
  target: THREE.Vector3,
) {
  const golden = Math.PI * (3 - Math.sqrt(5));
  const y = 1 - (index / Math.max(total - 1, 1)) * 2;
  const ring = Math.sqrt(Math.max(1 - y * y, 0));
  const theta = golden * index;

  const x = Math.cos(theta) * ring;
  const z = Math.sin(theta) * ring;

  // Cerebral proportions — longer front to back, flatter vertically.
  const px = x * 1.04;
  const py = y * 0.88;
  const pz = z * 1.26;

  // Longitudinal fissure between the two hemispheres.
  const fissure = 1 - 0.22 * Math.exp(-(px * px) / (2 * 0.09 * 0.09));
  // Cortical folds.
  const fold =
    1 +
    0.05 * Math.sin(px * 9 + pz * 5) * Math.cos(py * 7 - pz * 3) +
    range(random, -0.012, 0.012);
  const radius = fissure * fold;

  return target.set(
    px * radius * 1.05,
    py * radius * 0.9 + 0.03,
    pz * radius * 1.3,
  );
}

/**
 * Procedural neural brain.
 *
 * A synapse cloud plus a sparse set of local connections — the whole thing is
 * generated at runtime, so there is no model file to download. It breathes
 * slowly and leans towards the pointer.
 */
export function NeuralBrain({
  quality = "high",
  scale = 1,
}: {
  quality?: QualityTier;
  /** Overall size of the object. */
  scale?: number;
}) {
  const group = useRef<THREE.Group>(null);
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

  const { positions, synapses } = useMemo(() => {
    const counts = COUNT_BY_TIER[quality];
    const random = mulberry32(20261220);
    const vector = new THREE.Vector3();
    const nodes: THREE.Vector3[] = [];
    const pointArray = new Float32Array(counts.points * 3);

    for (let i = 0; i < counts.points; i += 1) {
      brainPoint(i, counts.points, random, vector);
      const node = vector.clone();
      nodes.push(node);
      pointArray[i * 3] = node.x;
      pointArray[i * 3 + 1] = node.y;
      pointArray[i * 3 + 2] = node.z;
    }

    // Sparse local wiring: each sampled node connects to its nearest
    // neighbours inside a fixed radius, which reads as cortical connectivity
    // without turning into a hairball.
    const segments: number[] = [];
    const limit = LINK_DISTANCE * LINK_DISTANCE;
    for (let i = 0; i < nodes.length; i += counts.linkStep) {
      const a = nodes[i];
      let links = 0;
      for (let j = i + 1; j < nodes.length && links < counts.linksPerNode; j += 1) {
        const b = nodes[j];
        if (a.distanceToSquared(b) <= limit) {
          segments.push(a.x, a.y, a.z, b.x, b.y, b.z);
          links += 1;
        }
      }
    }

    return {
      positions: pointArray,
      synapses: new Float32Array(segments),
    };
  }, [quality]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    if (group.current) {
      group.current.rotation.y += dt * 0.14;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        pointer.y * 0.16,
        Math.min(dt * 2, 1),
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        pointer.x * -0.07,
        Math.min(dt * 2, 1),
      );
    }

    if (cloud.current) {
      // Slow respiration.
      const breath = 1 + Math.sin(time * 0.8) * 0.022;
      cloud.current.scale.setScalar(breath);
    }
  });

  return (
    <group ref={group} scale={scale}>
      <group ref={cloud}>
        <points frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            size={0.033}
            map={dot}
            color="#c6e4ff"
            transparent
            opacity={0.92}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            sizeAttenuation
            toneMapped={false}
          />
        </points>

        {synapses.length ? (
          <lineSegments frustumCulled={false}>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[synapses, 3]} />
            </bufferGeometry>
            <lineBasicMaterial
              color="#4b93ff"
              transparent
              opacity={0.16}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
              toneMapped={false}
            />
          </lineSegments>
        ) : null}
      </group>

      <sprite scale={[3.4, 3, 1]}>
        <spriteMaterial
          map={glow}
          color="#2f7bff"
          transparent
          opacity={0.42}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>
    </group>
  );
}
