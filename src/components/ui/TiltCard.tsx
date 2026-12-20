"use client";

import {
  useCallback,
  useRef,
  type MouseEvent,
  type ReactNode,
} from "react";

import { cn, prefersReducedMotion } from "@/lib/utils";

type Props = {
  children: ReactNode;
  className?: string;
  /** Maximum rotation in degrees. */
  intensity?: number;
  glare?: boolean;
};

/**
 * Pointer-driven 3D tilt used by the project cards. Uses direct style writes
 * rather than React state so a fast pointer never re-renders the subtree.
 */
export function TiltCard({
  children,
  className,
  intensity = 6,
  glare = true,
}: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const glareRef = useRef<HTMLSpanElement>(null);

  const handleMove = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      const node = wrapRef.current;
      if (!node || prefersReducedMotion()) return;
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width;
      const py = (event.clientY - rect.top) / rect.height;

      node.style.transition = "transform 180ms ease-out";
      node.style.transform = `perspective(1000px) rotateY(${
        (px - 0.5) * intensity * 2
      }deg) rotateX(${(0.5 - py) * intensity * 2}deg) translateZ(0)`;

      if (glareRef.current) {
        glareRef.current.style.opacity = "1";
        glareRef.current.style.background = `radial-gradient(420px circle at ${
          px * 100
        }% ${py * 100}%, rgba(121,174,255,0.16), transparent 62%)`;
      }
    },
    [intensity],
  );

  const handleLeave = useCallback(() => {
    const node = wrapRef.current;
    if (!node) return;
    node.style.transition = "transform 620ms cubic-bezier(0.22, 1, 0.36, 1)";
    node.style.transform =
      "perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0)";
    if (glareRef.current) glareRef.current.style.opacity = "0";
  }, []);

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={cn("relative will-change-transform", className)}
    >
      {glare ? (
        <span
          ref={glareRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-500"
        />
      ) : null}
      {children}
    </div>
  );
}
