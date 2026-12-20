"use client";

import { Icon } from "@/components/ui/Icon";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Scrolls the current document back to the top.
 *
 * It targets the live Lenis instance when one exists so the motion matches the
 * rest of the site, and falls back to the native scroll otherwise.
 */
export function BackToTop({ className }: { className?: string }) {
  const handleClick = () => {
    const lenis = (
      window as unknown as { __lenis?: { scrollTo: (t: number, o?: object) => void } }
    ).__lenis;

    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={
        className ??
        "glass glass-hover group inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-2 text-[0.75rem] text-muted transition-colors duration-300 hover:text-gold-light"
      }
    >
      <Icon
        name="arrowDown"
        className="size-3.5 rotate-180 transition-transform duration-300 group-hover:-translate-y-0.5"
      />
      Back to top
    </button>
  );
}
