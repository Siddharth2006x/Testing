"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

import { clamp, isBrowser, prefersReducedMotion } from "@/lib/utils";
import type { QualityTier } from "@/lib/utils";

/**
 * React hooks, kept in a client module of their own.
 *
 * Turbopack refuses to let a module that imports React hooks be pulled into a
 * Server Component graph — and `lib/utils.ts` has to stay importable from
 * Server Components, because that is where the pure `cn` helper is called
 * during pre-rendering. Splitting the two keeps both rules satisfied.
 */

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (!window.matchMedia) return;
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/**
 * Device capability tier used to scale 3D complexity, particle counts and
 * pixel ratio. Never renders the heavy experience on low-end hardware.
 */
export function useQualityTier(): QualityTier {
  const isMobile = useMediaQuery("(max-width: 640px)");
  const isTablet = useMediaQuery("(max-width: 1024px)");
  const reduced = useReducedMotion();

  if (reduced) return "low";
  if (isMobile) return "low";
  if (isTablet) return "medium";
  return "high";
}

export function useWebGLSupport(): { supported: boolean; checked: boolean } {
  const [state, setState] = useState({ supported: false, checked: false });

  useEffect(() => {
    let supported = false;
    try {
      const canvas = document.createElement("canvas");
      supported = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext("webgl2") || canvas.getContext("webgl")),
      );
    } catch {
      supported = false;
    }
    setState({ supported, checked: true });
  }, []);

  return state;
}

/** Observes which section is currently in view for the floating navigation. */
export function useActiveSection(ids: string[], offset = 0.35): string {
  const [active, setActive] = useState(ids[0] ?? "");

  useEffect(() => {
    if (!isBrowser()) return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      {
        rootMargin: `-${Math.round(offset * 100)}% 0px -${Math.round(
          (1 - offset - 0.15) * 100,
        )}% 0px`,
        threshold: [0, 0.05, 0.15, 0.3, 0.5, 0.75, 1],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids, offset]);

  return active;
}

/** Fires once when the element scrolls into view — used to defer heavy 3D. */
export function useInViewOnce<T extends HTMLElement>(
  rootMargin = "200px",
): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [inView, rootMargin]);

  return [ref, inView];
}

export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? clamp(window.scrollY / scrollable, 0, 1) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return progress;
}

/** Smooth-scrolls to an anchor, respecting Lenis when it is active. */
export function useScrollToSection() {
  return useCallback((href: string) => {
    const id = href.startsWith("#") ? href.slice(1) : href;
    const target = document.getElementById(id);
    if (!target) return;

    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void };
      }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(target, { offset: -96, duration: 1.1 });
      return;
    }

    const top = target.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({
      top,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, []);
}
