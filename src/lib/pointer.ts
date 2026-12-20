/**
 * A tiny module-level pointer tracker.
 *
 * R3F's `state.pointer` only updates while the canvas itself receives pointer
 * events. The hero canvas sits underneath DOM glass panels, so we track the
 * pointer on `window` instead and let both the DOM overlays and the 3D scenes
 * read the same normalised values.
 */

export type PointerState = {
  /** Normalised pointer position, -1 → 1. */
  x: number;
  y: number;
  /** Scroll position in pixels. */
  scrollY: number;
  /** Scroll progress across the whole document, 0 → 1. */
  progress: number;
};

export const pointer: PointerState = {
  x: 0,
  y: 0,
  scrollY: 0,
  progress: 0,
};

const state = { attached: false, cleanup: () => {} };

function handlePointer(event: PointerEvent) {
  pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -((event.clientY / window.innerHeight) * 2 - 1);
}

function handleScroll() {
  pointer.scrollY = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  pointer.progress = scrollable > 0 ? Math.min(pointer.scrollY / scrollable, 1) : 0;
}

export function attachPointerTracking(): () => void {
  if (state.attached || typeof window === "undefined") return () => {};
  state.attached = true;

  window.addEventListener("pointermove", handlePointer, { passive: true });
  window.addEventListener("scroll", handleScroll, { passive: true });
  window.addEventListener("resize", handleScroll);
  pointer.x = 0;
  pointer.y = 0;
  handleScroll();

  state.cleanup = () => {
    state.attached = false;
    window.removeEventListener("pointermove", handlePointer);
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleScroll);
  };

  return state.cleanup;
}
