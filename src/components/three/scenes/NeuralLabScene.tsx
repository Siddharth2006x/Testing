"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { CanvasFrame } from "@/components/three/CanvasFrame";
import { mulberry32 } from "@/components/three/lib/random";
import { ParticleField } from "@/components/three/objects/ParticleField";
import { SceneLights } from "@/components/three/objects/SceneLights";
import { labAreas } from "@/data/aiLab";
import { pointer } from "@/lib/pointer";
import { cn, type QualityTier } from "@/lib/utils";

type NodeDatum = {
  id: string;
  position: [number, number, number];
  radius: number;
};

/** Deterministic, evenly distributed node positions on a sphere. */
function buildNodes(): NodeDatum[] {
  const random = mulberry32(20260601);
  const golden = Math.PI * (3 - Math.sqrt(5));

  return labAreas.map((area, index) => {
    const t = (index + 0.5) / labAreas.length;
    const y = 1 - t * 2;
    const ring = Math.sqrt(Math.max(1 - y * y, 0));
    const theta = golden * index;
    const distance = 2.35 + (1 - area.weight) * 0.85 + random() * 0.12;

    return {
      id: area.id,
      position: [
        Math.cos(theta) * ring * distance,
        y * 2.05,
        Math.sin(theta) * ring * distance,
      ],
      radius: 0.17 + area.weight * 0.13,
    };
  });
}

function Beam({
  end,
  active,
}: {
  end: [number, number, number];
  active: boolean;
}) {
  const { position, quaternion, length } = useMemo(() => {
    const vector = new THREE.Vector3(...end);
    const len = Math.max(vector.length(), 0.001);
    const mid = vector.clone().multiplyScalar(0.5);
    const orientation = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      vector.clone().normalize(),
    );
    return {
      position: mid.toArray() as [number, number, number],
      quaternion: orientation,
      length: len,
    };
  }, [end]);

  return (
    <mesh position={position} quaternion={quaternion}>
      <cylinderGeometry args={[0.005, 0.005, length, 6, 1, true]} />
      <meshBasicMaterial
        color={active ? "#8ff0ff" : "#4a86e0"}
        transparent
        opacity={active ? 0.85 : 0.22}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
        toneMapped={false}
      />
    </mesh>
  );
}

function LabNetwork({
  quality,
  activeId,
  onHover,
}: {
  quality: QualityTier;
  activeId: string | null;
  onHover: (id: string | null) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const nodes = useMemo(buildNodes, []);
  const segments = quality === "low" ? 16 : quality === "medium" ? 24 : 32;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current) {
      group.current.rotation.y += dt * 0.08;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        -pointer.y * 0.18,
        Math.min(dt * 2, 1),
      );
    }
    if (core.current) {
      core.current.rotation.y -= dt * 0.4;
      core.current.rotation.x += dt * 0.22;
    }
  });

  return (
    <group ref={group}>
      {/* Central core */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.42, 1]} />
        <meshBasicMaterial
          color="#7fd4ff"
          wireframe
          transparent
          opacity={0.7}
          toneMapped={false}
        />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.2, segments, segments]} />
        <meshStandardMaterial
          color="#dff2ff"
          emissive="#38e1ff"
          emissiveIntensity={2.6}
          toneMapped={false}
        />
      </mesh>
      <sprite scale={[2.4, 2.4, 1]}>
        <spriteMaterial
          color="#2f7bff"
          transparent
          opacity={0.28}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      {/* Cluster nodes */}
      {nodes.map((node) => {
        const active = activeId === node.id;
        return (
          <group key={node.id}>
            <Beam end={node.position} active={active} />
            <mesh
              position={node.position}
              scale={active ? 1.45 : 1}
              onPointerOver={(event) => {
                event.stopPropagation();
                onHover(node.id);
              }}
              onPointerOut={(event) => {
                event.stopPropagation();
                onHover(null);
              }}
            >
              <sphereGeometry args={[node.radius, segments, segments]} />
              <meshStandardMaterial
                color={active ? "#eaf7ff" : "#7fb2ff"}
                emissive={active ? "#38e1ff" : "#2f7bff"}
                emissiveIntensity={active ? 3.2 : 1.3}
                metalness={0.35}
                roughness={0.22}
                toneMapped={false}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function NeuralLabScene({
  quality,
  activeId,
  onHover,
  className,
}: {
  quality: QualityTier;
  activeId: string | null;
  onHover: (id: string | null) => void;
  className?: string;
}) {
  const particleCount = quality === "low" ? 110 : quality === "medium" ? 260 : 460;

  return (
    <CanvasFrame
      quality={quality}
      className={cn("h-full w-full", className)}
      camera={{ position: [0, 0.2, 7], fov: 42 }}
      fallbackLabel="Interactive 3D disabled"
    >
      <SceneLights quality={quality} tone="violet" />
      <ParticleField
        count={particleCount}
        bounds={[3, 9]}
        size={0.04}
        color="#9db8ff"
        opacity={0.55}
        speed={0.014}
        seed={31415926}
      />
      <LabNetwork quality={quality} activeId={activeId} onHover={onHover} />
    </CanvasFrame>
  );
}
