"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { mulberry32, range } from "@/components/three/lib/random";
import { createDotTexture } from "@/components/three/lib/textures";

type Props = {
  nodes: number;
  innerRadius?: number;
  outerRadius?: number;
  /** Maximum distance for a connection to be drawn. */
  linkDistance?: number;
  maxLinks?: number;
  color?: string;
  nodeSize?: number;
  linkOpacity?: number;
  flatten?: number;
  spin?: number;
  seed?: number;
};

/**
 * Interconnected node network — the "neural" motif used in the hero backdrop
 * and the AI Lab. Nodes and links are generated once and animated as a whole
 * group, which keeps the per-frame cost flat regardless of node count.
 */
export function NeuralNetworkField({
  nodes,
  innerRadius = 3.5,
  outerRadius = 10,
  linkDistance = 2.4,
  maxLinks = 260,
  color = "#5b9dff",
  nodeSize = 0.075,
  linkOpacity = 0.22,
  flatten = 0.65,
  spin = 0.012,
  seed = 90210,
}: Props) {
  const group = useRef<THREE.Group>(null);
  const texture = useMemo(() => createDotTexture(), []);

  useEffect(() => () => texture.dispose(), [texture]);

  const { nodePositions, linkPositions } = useMemo(() => {
    const random = mulberry32(seed);
    const points: THREE.Vector3[] = [];

    for (let i = 0; i < nodes; i += 1) {
      const radius = range(random, innerRadius, outerRadius);
      const theta = random() * Math.PI * 2;
      const phi = Math.acos(2 * random() - 1);
      points.push(
        new THREE.Vector3(
          radius * Math.sin(phi) * Math.cos(theta),
          radius * Math.cos(phi) * flatten,
          radius * Math.sin(phi) * Math.sin(theta),
        ),
      );
    }

    const nodeArray = new Float32Array(points.length * 3);
    points.forEach((point, index) => {
      nodeArray[index * 3] = point.x;
      nodeArray[index * 3 + 1] = point.y;
      nodeArray[index * 3 + 2] = point.z;
    });

    const links: number[] = [];
    const linkLimitSq = linkDistance * linkDistance;

    outer: for (let i = 0; i < points.length; i += 1) {
      for (let j = i + 1; j < points.length; j += 1) {
        if (points[i].distanceToSquared(points[j]) < linkLimitSq) {
          links.push(
            points[i].x,
            points[i].y,
            points[i].z,
            points[j].x,
            points[j].y,
            points[j].z,
          );
          if (links.length / 6 >= maxLinks) break outer;
        }
      }
    }

    return {
      nodePositions: nodeArray,
      linkPositions: new Float32Array(links),
    };
  }, [
    nodes,
    innerRadius,
    outerRadius,
    linkDistance,
    maxLinks,
    flatten,
    seed,
  ]);

  const linkMaterial = useRef<THREE.LineBasicMaterial>(null);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current) {
      group.current.rotation.y += dt * spin;
      group.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.06) * 0.06 - 0.05;
    }
    if (linkMaterial.current) {
      linkMaterial.current.opacity =
        linkOpacity * (0.72 + Math.sin(state.clock.elapsedTime * 0.7) * 0.28);
    }
  });

  return (
    <group ref={group} frustumCulled={false}>
      <points frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={nodeSize}
          map={texture}
          color={color}
          transparent
          opacity={0.95}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          sizeAttenuation
          toneMapped={false}
        />
      </points>

      <lineSegments frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linkPositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          ref={linkMaterial}
          color={color}
          transparent
          opacity={linkOpacity}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </lineSegments>
    </group>
  );
}
