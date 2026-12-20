"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { navItems } from "@/data/nav";
import { useScrollProgress } from "@/lib/hooks";
import { cn } from "@/lib/utils";

type Indicator = { left: number; width: number; ready: boolean };

/** `/about/` and `/about` must resolve to the same navigation item. */
function normalise(pathname: string): string {
  if (!pathname) return "/";
  const stripped = pathname.replace(/\/+$/, "");
  return stripped === "" ? "/" : stripped;
}

/**
 * Floating glass navigation.
 *
 * The active destination is marked by a single sliding pane of gold glass
 * rather than a per-item highlight, so the indicator travels between routes
 * instead of blinking in and out. Destinations are real documents — every
 * entry in `navItems` is a page, not an anchor.
 */
export function Navbar() {
  const pathname = normalise(usePathname());
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState<Indicator>({
    left: 0,
    width: 0,
    ready: false,
  });
  const listRef = useRef<HTMLUListElement>(null);
  const progress = useScrollProgress();

  const isActive = useCallback(
    (href: string) =>
      href === "/" ? pathname === "/" : pathname.startsWith(href),
    [pathname],
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Measure the active link so the glass pane can slide to it. Measuring in
  // layout pixels (not transforms) keeps the motion frame-accurate.
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const link = list.querySelector<HTMLElement>(`[data-active="true"]`);
    if (!link) {
      setIndicator((prev) => (prev.ready ? { ...prev, ready: false } : prev));
      return;
    }
    setIndicator((prev) =>
      prev.left === link.offsetLeft && prev.width === link.offsetWidth && prev.ready
        ? prev
        : { left: link.offsetLeft, width: link.offsetWidth, ready: true },
    );
  }, []);

  useEffect(() => {
    measure();
    const list = listRef.current;
    if (!list) return;

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    window.addEventListener("resize", measure);
    // Webfonts settle after first paint and shift the label widths.
    void document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  // Lock scrolling + support Escape while the mobile menu is open.
  useEffect(() => {
    const lenis = (
      window as unknown as { __lenis?: { stop: () => void; start: () => void } }
    ).__lenis;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      lenis?.stop();
      const onKey = (event: KeyboardEvent) => {
        if (event.key === "Escape") setMenuOpen(false);
      };
      window.addEventListener("keydown", onKey);
      return () => {
        document.body.style.overflow = "";
        lenis?.start();
        window.removeEventListener("keydown", onKey);
      };
    }

    document.body.style.overflow = "";
    lenis?.start();
  }, [menuOpen]);

  return (
    <>
      {/* Scroll progress — a single golden thread across the top */}
      <div
        aria-hidden
        data-print-hide
        className="fixed inset-x-0 top-0 z-[120] h-px bg-transparent"
      >
        <div
          className="h-full origin-left bg-linear-to-r from-gold-deep via-gold to-gold-light transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header
        data-print-hide
        className="fixed inset-x-0 top-0 z-[110] flex justify-center px-3 pt-3 sm:px-4 sm:pt-4"
      >
        <nav
          aria-label="Primary"
          className={cn(
            "flex w-full max-w-[86rem] items-center justify-between gap-3 rounded-full px-3 py-2.5 transition-all duration-500 sm:px-4",
            scrolled
              ? "glass-nav"
              : "border border-transparent bg-white/[0.015] backdrop-blur-md",
          )}
        >
          {/* Brand — a golden monogram and the name */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-full pr-2 pl-1"
            aria-label="Siddharth P — home"
          >
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-xl border border-gold/45 bg-[linear-gradient(150deg,rgba(255,240,205,0.22)_0%,rgba(217,169,40,0.16)_45%,rgba(8,8,8,0.6)_100%)] shadow-[inset_0_1px_0_rgba(255,246,226,0.4)]">
              <span
                aria-hidden
                className="absolute inset-0 rounded-xl bg-gold/30 blur-md transition-opacity duration-500 sm:opacity-70 sm:group-hover:opacity-100"
              />
              <span className="font-serif relative text-[1.15rem] leading-none font-semibold text-gold-light">
                S
              </span>
            </span>
            <span className="font-display text-[0.78rem] font-semibold tracking-[0.28em] text-fg uppercase transition-colors duration-300 group-hover:text-white">
              Siddharth P.
            </span>
          </Link>

          {/* Desktop navigation */}
          <ul ref={listRef} className="relative hidden items-center gap-0.5 xl:flex">
            {/* Sliding golden indicator */}
            <span
              aria-hidden
              className="absolute top-1/2 left-0 h-8 rounded-full border border-gold/30 bg-gold/12 shadow-[inset_0_1px_0_rgba(255,246,226,0.28),0_10px_30px_-16px_rgba(217,169,40,0.9)] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: indicator.width,
                transform: `translate3d(${indicator.left}px, -50%, 0)`,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    data-active={active ? "true" : "false"}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-[0.8rem] font-medium transition-colors duration-300",
                      active ? "text-gold-light" : "text-muted hover:text-fg",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <MagneticButton
              href="/contact"
              size="md"
              icon="send"
              iconPosition="left"
              className="hidden sm:inline-flex"
            >
              Let&rsquo;s Talk
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="relative grid size-10 place-items-center rounded-full border border-gold/25 bg-white/[0.04] text-fg transition-colors duration-300 hover:border-gold/55 hover:text-gold-light xl:hidden"
            >
              {/* Two bars that rotate into an X — no icon swap, so it animates. */}
              <span className="sr-only">
                {menuOpen ? "Close menu" : "Open menu"}
              </span>
              <span
                aria-hidden
                className="absolute h-[1.5px] w-[1.05rem] rounded-full bg-current transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: menuOpen
                    ? "translateY(0) rotate(45deg)"
                    : "translateY(-3.5px)",
                }}
              />
              <span
                aria-hidden
                className="absolute h-[1.5px] w-[1.05rem] rounded-full bg-current transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  transform: menuOpen
                    ? "translateY(0) rotate(-45deg)"
                    : "translateY(3.5px)",
                }}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile / tablet navigation */}
      <div
        id="mobile-navigation"
        hidden={!menuOpen}
        className={cn(
          "fixed inset-0 z-[105] xl:hidden",
          menuOpen ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div
          className="absolute inset-0 bg-obsidian/85 backdrop-blur-xl transition-opacity duration-400"
          style={{ opacity: menuOpen ? 1 : 0 }}
          onClick={() => setMenuOpen(false)}
          aria-hidden
        />
        <div
          className="glass-strong absolute inset-x-3 top-[4.6rem] max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl p-3 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-4"
          style={{
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(-14px)",
          }}
        >
          <ul className="flex flex-col">
            {navItems.map((item, index) => {
              const active = isActive(item.href);
              return (
                <li
                  key={item.id}
                  className="transition-all duration-400 ease-out"
                  style={{
                    opacity: menuOpen ? 1 : 0,
                    transform: menuOpen ? "translateY(0)" : "translateY(-8px)",
                    transitionDelay: menuOpen ? `${80 + index * 35}ms` : "0ms",
                  }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between gap-4 rounded-2xl px-4 py-3.5 transition-colors duration-300",
                      active
                        ? "bg-gold/12 text-gold-light"
                        : "text-fg/85 hover:bg-white/[0.04] hover:text-white",
                    )}
                  >
                    <span className="flex flex-col">
                      <span className="text-[0.95rem] font-medium">{item.label}</span>
                      <span className="text-[0.72rem] text-muted">
                        {item.description}
                      </span>
                    </span>
                    <Icon
                      name={active ? "circleDot" : "chevronRight"}
                      className={cn(
                        "size-4 shrink-0",
                        active ? "text-gold" : "text-muted/60",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-3 px-1 pb-1">
            <MagneticButton
              href="/contact"
              size="lg"
              icon="send"
              iconPosition="left"
              className="w-full"
              onClick={() => setMenuOpen(false)}
            >
              Let&rsquo;s Talk
            </MagneticButton>
          </div>
        </div>
      </div>
    </>
  );
}
