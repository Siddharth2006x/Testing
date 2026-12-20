"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import { LoadingScreen } from "@/components/layout/LoadingScreen";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { attachPointerTracking } from "@/lib/pointer";
import { prefersReducedMotion } from "@/lib/utils";

const IntroContext = createContext({ ready: true, reduced: false });

/** Lets sections wait for the cinematic intro before animating. */
export function useIntro() {
  return useContext(IntroContext);
}

/* ------------------------------------------------------------------ *
 * Smooth scrolling (Lenis) wired into the GSAP ticker so ScrollTrigger
 * and the scroll position never fall out of sync.
 * ------------------------------------------------------------------ */
function useSmoothScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    let lenis: import("lenis").default | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    let cancelled = false;

    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;

      lenis = new Lenis({
        duration: 1.05,
        lerp: 0.1,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      });

      (window as unknown as { __lenis?: unknown }).__lenis = lenis;

      const onScroll = () => ScrollTrigger.update();
      lenis.on("scroll", onScroll);

      rafCallback = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    });

    return () => {
      cancelled = true;
      if (rafCallback) gsap.ticker.remove(rafCallback);
      gsap.ticker.lagSmoothing(500, 33);
      lenis?.destroy();
      delete (window as unknown as { __lenis?: unknown }).__lenis;
    };
  }, [enabled]);
}

/* ------------------------------------------------------------------ *
 * One document-level anchor handler: keeps every in-page link smooth,
 * updates the URL hash and moves focus for keyboard users.
 * ------------------------------------------------------------------ */
function useAnchorNavigation() {
  useEffect(() => {
    const scrollToTarget = (target: HTMLElement) => {
      const lenis = (
        window as unknown as {
          __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void };
        }
      ).__lenis;

      if (lenis) {
        lenis.scrollTo(target, { offset: -92, duration: 1.1 });
      } else {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - 92,
          behavior: prefersReducedMotion() ? "auto" : "smooth",
        });
      }

      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    };

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as Element | null)?.closest?.(
        'a[href^="#"]',
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;

      const target = document.getElementById(href.slice(1));
      if (!target) return;

      event.preventDefault();
      scrollToTarget(target);
      window.history.replaceState(null, "", href);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
}

export function AppProviders({ children }: { children: ReactNode }) {
  const reduced = useMemo(() => prefersReducedMotion(), []);
  const [ready, setReady] = useState(reduced);

  useEffect(() => attachPointerTracking(), []);

  useSmoothScroll(!reduced);
  useAnchorNavigation();

  useEffect(() => {
    // Recalculate trigger positions once fonts and layout have settled.
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => window.clearTimeout(id);
  }, []);

  const value = useMemo(() => ({ ready, reduced }), [ready, reduced]);

  return (
    <IntroContext.Provider value={value}>
      {!reduced ? <LoadingScreen onComplete={() => setReady(true)} /> : null}
      {children}
    </IntroContext.Provider>
  );
}
