"use client";

import { Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";

import { SceneFallback } from "@/components/three/SceneFallback";
import { useWebGLSupport } from "@/lib/hooks";
import { cn, type QualityTier } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  quality: QualityTier;
  camera?: {
    position?: [number, number, number];
    fov?: number;
    near?: number;
    far?: number;
  };
  /** Allows the caller to keep the canvas interactive when overlays sit on top. */
  eventSource?: HTMLElement;
  fallbackLabel?: string;
};

/**
 * Shared WebGL host.
 *
 * - Lazily mounts the canvas only once it is near the viewport.
 * - Stops the render loop when the canvas scrolls away or the tab is hidden.
 * - Caps the device pixel ratio per quality tier.
 * - Renders an accessible static fallback when WebGL is unavailable.
 */
export function CanvasFrame({
  children,
  className,
  quality,
  camera,
  fallbackLabel,
}: Props) {
  const holder = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const { supported, checked } = useWebGLSupport();

  useEffect(() => {
    const node = holder.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setMounted(true);
      },
      { rootMargin: "320px 0px", threshold: 0 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const dpr: [number, number] =
    quality === "high" ? [1, 1.85] : quality === "medium" ? [1, 1.4] : [1, 1.15];

  const shouldRender = mounted && visible && pageVisible;

  return (
    <div ref={holder} className={cn("relative", className)}>
      {checked && !supported ? (
        <SceneFallback label={fallbackLabel} />
      ) : mounted ? (
        <Canvas
          frameloop={shouldRender ? "always" : "never"}
          dpr={dpr}
          camera={{
            position: camera?.position ?? [0, 0.4, 6.4],
            fov: camera?.fov ?? 40,
            near: camera?.near ?? 0.1,
            far: camera?.far ?? 100,
          }}
          gl={{
            alpha: true,
            antialias: quality !== "low",
            powerPreference: "high-performance",
            preserveDrawingBuffer: false,
          }}
          onCreated={({ gl }) => {
            gl.toneMapping = THREE.ACESFilmicToneMapping;
            gl.toneMappingExposure = 1.02;
          }}
        >
          <Suspense fallback={null}>{children}</Suspense>
        </Canvas>
      ) : null}
    </div>
  );
}
