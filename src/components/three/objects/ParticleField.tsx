"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { mulberry32, range } from "@/components/three/lib/random";
import { createDotTexture } from "@/components/three/lib/textures";

type Props = {
  count: number;
  /** Inner and outer radius of the cloud. */
  bounds?: [number, number];
  size?: number;
  color?: string;
  opacity?: number;
  /** Vertical squash so the cloud reads as a disk rather than a ball. */
  flatten?: number;
  speed?: number;
  seed?: number;
};

/** Additive point cloud — used for ambient energy particles. */
export function ParticleField({
  count,
  bounds = [3, 11],
  size = 0.05,
  color = "#F8D77A",
  opacity = 0.75,
  flatten = 0.6,
  speed = 0.02,
  seed = 1337,
}: Props) {
  const points = useRef<THREE.Points>(null);
  const texture = useMemo(() => createDotTexture(), []);

  useEffect(() => () => texture.dispose(), [texture]);

  const positions = useMemo(() => {
    const random = mulberry32(seed);
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = range(random, bounds[0], bounds[1]);
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      array[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      array[i * 3 + 1] =
        radius * Math.cos(phi) * flatten * range(random, 0.4, 1);
      array[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    return array;
  }, [count, bounds, flatten, seed]);

  useFrame((state, delta) => {
    const node = points.current;
    if (!node) return;
    const dt = Math.min(delta, 0.05);
    node.rotation.y += dt * speed;
    node.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.05;
  });

  return (
    <points ref={points} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={size}
        map={texture}
        color={color}
        transparent
        opacity={opacity}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        toneMapped={false}
      />
    </points>
  );
}
