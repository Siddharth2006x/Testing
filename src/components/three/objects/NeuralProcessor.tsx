"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { mulberry32, range } from "@/components/three/lib/random";
import {
  createGlowTexture,
  createLabelTexture,
} from "@/components/three/lib/textures";
import { pointer } from "@/lib/pointer";
import type { QualityTier } from "@/lib/utils";

/* ------------------------------------------------------------------ *
 * Sub-assemblies
 * ------------------------------------------------------------------ */

/** Emissive ring that orbits the core. */
function OrbitRing({
  radius,
  tilt,
  speed,
  tube = 0.008,
  color = "#38e1ff",
  electrons = 1,
}: {
  radius: number;
  tilt: [number, number, number];
  speed: number;
  tube?: number;
  color?: string;
  electrons?: number;
}) {
  const group = useRef<THREE.Group>(null);
  const electronRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    if (group.current) group.current.rotation.z += dt * speed;

    const time = state.clock.elapsedTime;
    electronRefs.current.forEach((mesh, index) => {
      if (!mesh) return;
      const offset = (index / electrons) * Math.PI * 2;
      const angle = time * speed * 4 + offset;
      mesh.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0);
    });
  });

  return (
    <group rotation={tilt}>
      <group ref={group}>
        <mesh>
          <torusGeometry args={[radius, tube, 8, 96]} />
          <meshStandardMaterial
            color="#0a1730"
            emissive={color}
            emissiveIntensity={2.1}
            roughness={0.35}
            metalness={0.4}
            toneMapped={false}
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
          <sphereGeometry args={[0.028, 12, 12]} />
          <meshBasicMaterial color="#dff2ff" toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

/** Glass shard that drifts around the processor. */
function GlassShard({
  position,
  scale,
  phase,
  quality,
}: {
  position: [number, number, number];
  scale: number;
  phase: number;
  quality: QualityTier;
}) {
  const mesh = useRef<THREE.Mesh>(null);
  const baseY = position[1];

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    if (!mesh.current) return;
    mesh.current.position.y = baseY + Math.sin(time * 0.7 + phase) * 0.09;
    mesh.current.rotation.x = time * 0.16 + phase;
    mesh.current.rotation.y = time * 0.22 + phase;
  });

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <boxGeometry args={[1, 1, 1]} />
      {quality === "high" ? (
        <meshPhysicalMaterial
          color="#cfe4ff"
          metalness={0.1}
          roughness={0.08}
          transmission={0.9}
          thickness={0.6}
          ior={1.4}
          transparent
          opacity={0.9}
          envMapIntensity={1.6}
        />
      ) : (
        <meshStandardMaterial
          color="#9dc6ff"
          metalness={0.3}
          roughness={0.15}
          transparent
          opacity={0.28}
          emissive="#2f7bff"
          emissiveIntensity={0.5}
        />
      )}
    </mesh>
  );
}

/** Always faces the camera, cancelling the parent's rotation. */
function AILabel({ size, quality }: { size: number; quality: QualityTier }) {
  const mesh = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => createLabelTexture("AI"), []);
  const parentQuaternion = useMemo(() => new THREE.Quaternion(), []);

  useEffect(() => () => texture.dispose(), [texture]);

  useFrame((state) => {
    const node = mesh.current;
    if (!node?.parent) return;
    node.parent.getWorldQuaternion(parentQuaternion);
    node.quaternion.copy(
      parentQuaternion.invert().multiply(state.camera.quaternion),
    );
  });

  return (
    <mesh ref={mesh} position={[0, 0.46, 0.68]} renderOrder={2}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial
        map={texture}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        toneMapped={false}
        opacity={quality === "low" ? 0.9 : 1}
      />
    </mesh>
  );
}

/* ------------------------------------------------------------------ *
 * Main object
 * ------------------------------------------------------------------ */

export function NeuralProcessor({ quality = "high" }: { quality?: QualityTier }) {
  const root = useRef<THREE.Group>(null);
  const core = useRef<THREE.Group>(null);
  const innerCube = useRef<THREE.Mesh>(null);

  const glow = useMemo(() => createGlowTexture(), []);
  useEffect(() => () => glow.dispose(), [glow]);

  const plates = useMemo(
    () => [
      { radius: 2.0, height: 0.14, y: -0.78 },
      { radius: 1.68, height: 0.2, y: -0.58 },
      { radius: 1.34, height: 0.24, y: -0.36 },
    ],
    [],
  );

  const ringDots = useMemo(() => {
    const random = mulberry32(4242);
    const count = quality === "low" ? 12 : quality === "medium" ? 18 : 26;
    return Array.from({ length: count }, (_, index) => {
      const angle = (index / count) * Math.PI * 2;
      const radius = 1.74;
      return {
        position: [Math.cos(angle) * radius, -0.62, Math.sin(angle) * radius] as [
          number,
          number,
          number,
        ],
        scale: range(random, 0.018, 0.032),
      };
    });
  }, [quality]);

  const traces = useMemo(() => {
    const random = mulberry32(9091);
    const count = quality === "low" ? 6 : 10;
    return Array.from({ length: count }, (_, index) => {
      const angle = (index / count) * Math.PI * 2 + random() * 0.2;
      const inner = 0.5;
      const length = range(random, 0.7, 1.05);
      const radius = inner + length / 2;
      return {
        position: [Math.cos(angle) * radius, -0.44, Math.sin(angle) * radius] as [
          number,
          number,
          number,
        ],
        rotationY: -angle,
        length,
      };
    });
  }, [quality]);

  const shards = useMemo(() => {
    const random = mulberry32(777);
    const count = quality === "low" ? 4 : quality === "medium" ? 6 : 9;
    return Array.from({ length: count }, () => {
      const angle = random() * Math.PI * 2;
      const radius = range(random, 1.5, 2.4);
      return {
        position: [
          Math.cos(angle) * radius,
          range(random, -0.3, 1.5),
          Math.sin(angle) * radius * 0.7 - 0.3,
        ] as [number, number, number],
        scale: range(random, 0.055, 0.13),
        phase: random() * Math.PI * 2,
      };
    });
  }, [quality]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const time = state.clock.elapsedTime;

    if (root.current) {
      root.current.rotation.y += dt * 0.16;
      root.current.rotation.x = THREE.MathUtils.lerp(
        root.current.rotation.x,
        pointer.y * 0.1,
        Math.min(dt * 2.4, 1),
      );
      root.current.rotation.z = THREE.MathUtils.lerp(
        root.current.rotation.z,
        pointer.x * -0.05,
        Math.min(dt * 2.4, 1),
      );
      root.current.position.y = Math.sin(time * 0.55) * 0.075;
      root.current.position.x = THREE.MathUtils.lerp(
        root.current.position.x,
        pointer.x * 0.16,
        Math.min(dt * 1.6, 1),
      );
    }

    if (core.current) {
      core.current.rotation.y -= dt * 0.5;
    }

    if (innerCube.current) {
      innerCube.current.rotation.x += dt * 0.45;
      innerCube.current.rotation.y += dt * 0.32;
    }
  });

  return (
    <group ref={root}>
      {/* Stacked chip plates */}
      {plates.map((plate, index) => (
        <mesh key={plate.radius} position={[0, plate.y, 0]}>
          <cylinderGeometry args={[plate.radius, plate.radius, plate.height, 72]} />
          <meshStandardMaterial
            color={index === 2 ? "#0f1e3a" : "#0b1730"}
            metalness={0.95}
            roughness={index === 2 ? 0.2 : 0.3}
            envMapIntensity={1.25}
          />
        </mesh>
      ))}

      {/* Glowing edge rings on each plate */}
      {plates.map((plate) => (
        <mesh
          key={`edge-${plate.radius}`}
          position={[0, plate.y + plate.height / 2, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <ringGeometry args={[plate.radius - 0.035, plate.radius, 96]} />
          <meshBasicMaterial
            color="#59c8ff"
            transparent
            opacity={0.55}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Circuit dots + traces */}
      {ringDots.map((dot, index) => (
        <mesh key={`dot-${index}`} position={dot.position}>
          <sphereGeometry args={[dot.scale, 8, 8]} />
          <meshBasicMaterial color="#bde7ff" toneMapped={false} />
        </mesh>
      ))}

      {traces.map((trace, index) => (
        <mesh
          key={`trace-${index}`}
          position={trace.position}
          rotation={[0, trace.rotationY, 0]}
        >
          <boxGeometry args={[trace.length, 0.007, 0.007]} />
          <meshStandardMaterial
            color="#0a1730"
            emissive="#38e1ff"
            emissiveIntensity={1.8}
            toneMapped={false}
          />
        </mesh>
      ))}

      {/* Energy pedestal */}
      <mesh position={[0, -0.14, 0]}>
        <cylinderGeometry args={[0.62, 0.86, 0.46, 48, 1, true]} />
        <meshBasicMaterial
          color="#2f7bff"
          transparent
          opacity={0.16}
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </mesh>

      <mesh position={[0, -0.06, 0]}>
        <cylinderGeometry args={[0.3, 0.34, 0.34, 40]} />
        <meshStandardMaterial
          color="#0d2044"
          metalness={0.9}
          roughness={0.25}
          emissive="#1d4fd8"
          emissiveIntensity={0.7}
          envMapIntensity={1.3}
        />
      </mesh>

      {/* Backlight glow */}
      <sprite position={[0, 0.46, -0.7]} scale={[3.6, 3.6, 1]}>
        <spriteMaterial
          map={glow}
          color="#79b0ff"
          transparent
          opacity={0.5}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          toneMapped={false}
        />
      </sprite>

      {/* Core */}
      <group ref={core} position={[0, 0.46, 0]}>
        {quality === "high" ? (
          <mesh>
            <icosahedronGeometry args={[0.62, 2]} />
            <meshPhysicalMaterial
              color="#d5e8ff"
              metalness={0}
              roughness={0.06}
              transmission={0.92}
              thickness={1.1}
              ior={1.45}
              clearcoat={1}
              clearcoatRoughness={0.08}
              transparent
              envMapIntensity={1.8}
            />
          </mesh>
        ) : (
          <mesh>
            <icosahedronGeometry args={[0.62, 1]} />
            <meshStandardMaterial
              color="#8fc0ff"
              metalness={0.2}
              roughness={0.1}
              transparent
              opacity={0.22}
              emissive="#2f7bff"
              emissiveIntensity={0.6}
              envMapIntensity={1.4}
            />
          </mesh>
        )}

        <mesh>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshBasicMaterial
            color="#2f7bff"
            wireframe
            transparent
            opacity={0.5}
            toneMapped={false}
          />
        </mesh>

        <mesh ref={innerCube}>
          <boxGeometry args={[0.42, 0.42, 0.42]} />
          <meshStandardMaterial
            color="#0b1d40"
            emissive="#3f8dff"
            emissiveIntensity={2.4}
            metalness={0.6}
            roughness={0.25}
            toneMapped={false}
          />
        </mesh>
      </group>

      <AILabel size={0.62} quality={quality} />

      {/* Orbiting rings */}
      <group position={[0, 0.46, 0]}>
        <OrbitRing
          radius={0.98}
          tilt={[-1.15, 0.25, 0]}
          speed={0.42}
          electrons={quality === "low" ? 1 : 2}
        />
        <OrbitRing
          radius={1.3}
          tilt={[0.85, -0.4, 0.3]}
          speed={-0.3}
          tube={0.006}
          color="#7fb2ff"
          electrons={1}
        />
      </group>

      {/* Drifting glass shards */}
      {shards.map((shard, index) => (
        <GlassShard
          key={index}
          position={shard.position}
          scale={shard.scale}
          phase={shard.phase}
          quality={quality}
        />
      ))}
    </group>
  );
}
