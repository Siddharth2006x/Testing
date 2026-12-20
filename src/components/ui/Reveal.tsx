"use client";

import { useEffect, useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";

import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  /** Vertical offset in pixels for the entrance. */
  y?: number;
  delay?: number;
  duration?: number;
  /** Stagger direct children instead of animating the wrapper. */
  stagger?: number;
  id?: string;
  "aria-labelledby"?: string;
};

/**
 * Scroll-triggered reveal powered by GSAP ScrollTrigger.
 *
 * The hidden state lives in CSS (`[data-reveal]`) so there is no flash of
 * visible content, and a `<noscript>` rule in the document head restores
 * everything when JavaScript is unavailable.
 */
export function Reveal({
  children,
  as: Tag = "div",
  className,
  y = 26,
  delay = 0,
  duration = 0.9,
  stagger,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useIsomorphicLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (reduced) {
      gsap.set(node, { opacity: 1, y: 0 });
      if (stagger) gsap.set(Array.from(node.children), { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      if (stagger) {
        // The wrapper carries the CSS hidden state, so unhide it immediately and
        // stagger only the children.
        gsap.set(node, { opacity: 1, y: 0 });
        gsap.fromTo(
          Array.from(node.children),
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: "power3.out",
            stagger,
            scrollTrigger: {
              trigger: node,
              start: "top 88%",
              once: true,
            },
          },
        );
        return;
      }

      gsap.fromTo(
        node,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration,
          delay,
          ease: "power3.out",
          scrollTrigger: {
            trigger: node,
            start: "top 88%",
            once: true,
          },
        },
      );
    }, node);

    return () => ctx.revert();
  }, [reduced, y, delay, duration, stagger]);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={cn(className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Refreshes ScrollTrigger after layout-affecting changes (fonts, images, 3D). */
export function useRefreshScrollTrigger(deps: unknown[] = []) {
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 220);
    return () => window.clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
