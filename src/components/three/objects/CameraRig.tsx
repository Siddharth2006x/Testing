"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import { pointer } from "@/lib/pointer";

type Props = {
  /** Resting camera position. */
  base: [number, number, number];
  lookAt?: [number, number, number];
  /** How far the camera drifts with the pointer. */
  intensity?: number;
  /** Extra dolly applied across the first viewport of scrolling. */
  scrollDepth?: number;
};

/** Damped pointer parallax + optional scroll dolly for cinematic depth. */
export function CameraRig({
  base,
  lookAt = [0, 0, 0],
  intensity = 0.5,
  scrollDepth = 0,
}: Props) {
  const anchor = useMemo(() => new THREE.Vector3(...base), [base]);
  const focus = useMemo(() => new THREE.Vector3(...lookAt), [lookAt]);
  const position = useRef(anchor.clone());

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const viewport =
      typeof window === "undefined" ? 900 : Math.max(window.innerHeight, 1);
    const p = scrollDepth
      ? Math.min(Math.max(pointer.scrollY / viewport, 0), 1)
      : 0;

    const targetX = anchor.x + pointer.x * intensity;
    const targetY =
      anchor.y + pointer.y * intensity * 0.6 + p * scrollDepth * 0.5;
    const targetZ = anchor.z + p * scrollDepth * 1.7;

    const factor = 1 - Math.exp(-2.8 * dt);
    position.current.x += (targetX - position.current.x) * factor;
    position.current.y += (targetY - position.current.y) * factor;
    position.current.z += (targetZ - position.current.z) * factor;

    state.camera.position.copy(position.current);
    state.camera.lookAt(focus);
  });

  return null;
}
