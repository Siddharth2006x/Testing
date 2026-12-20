/**
 * A tiny module-level pointer tracker.
 *
 * R3F's `state.pointer` only updates while the canvas itself receives pointer
 * events. The hero canvas sits underneath DOM glass panels, so we track the
 * pointer on `window` instead and let both the DOM overlays and the 3D scenes
 * read the same normalised values.
 *
 * The same listener also drives the specular lighting on every glass surface:
 * it writes `--sheen-x` / `--sheen-y` on the pane under the cursor so the
 * highlight follows the pointer without a React render.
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

/**
 * Every material that paints the shared specular layer. Keeping the list here
 * means a new panel material automatically receives the pointer-driven
 * highlight without any component-level wiring.
 */
const GLASS_SELECTOR =
  ".glass, .glass-strong, .glass-nav, .glass-crystal, .glass-frosted, .glass-liquid, .glass-smoked, .glass-metal";

const state = {
  attached: false,
  cleanup: () => {},
  rafId: 0,
  pending: null as PointerEvent | null,
  lit: null as HTMLElement | null,
};

function handleScroll() {
  pointer.scrollY = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  pointer.progress = scrollable > 0 ? Math.min(pointer.scrollY / scrollable, 1) : 0;
}

/**
 * Throttled to one frame: moving the highlight is a paint-only change, but
 * reading a bounding rect on every raw event could still thrash layout.
 */
function applySheen() {
  state.rafId = 0;
  const event = state.pending;
  if (!event) return;

  const target = event.target as Element | null;
  const pane = (target?.closest?.(GLASS_SELECTOR) ?? null) as HTMLElement | null;

  if (pane !== state.lit) {
    if (state.lit) {
      state.lit.style.removeProperty("--sheen-x");
      state.lit.style.removeProperty("--sheen-y");
    }
    state.lit = pane;
  }

  if (!pane) return;

  const rect = pane.getBoundingClientRect();
  if (!rect.width || !rect.height) return;

  pane.style.setProperty(
    "--sheen-x",
    `${((event.clientX - rect.left) / rect.width) * 100}%`,
  );
  pane.style.setProperty(
    "--sheen-y",
    `${((event.clientY - rect.top) / rect.height) * 100}%`,
  );
}

function handlePointer(event: PointerEvent) {
  pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
  pointer.y = -((event.clientY / window.innerHeight) * 2 - 1);

  if (event.pointerType === "touch") return;
  state.pending = event;
  if (!state.rafId) state.rafId = requestAnimationFrame(applySheen);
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
    if (state.rafId) cancelAnimationFrame(state.rafId);
    state.rafId = 0;
    state.pending = null;
    if (state.lit) {
      state.lit.style.removeProperty("--sheen-x");
      state.lit.style.removeProperty("--sheen-y");
      state.lit = null;
    }
    window.removeEventListener("pointermove", handlePointer);
    window.removeEventListener("scroll", handleScroll);
    window.removeEventListener("resize", handleScroll);
  };

  return state.cleanup;
}
