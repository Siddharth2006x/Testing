"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { cn, useActiveSection, useScrollProgress } from "@/lib/utils";

const sectionIds = navItems.map((item) => item.id);

type Indicator = { left: number; width: number; ready: boolean };

/**
 * Floating iOS-style glass navigation.
 *
 * The active section is marked by a single sliding pane of glass rather than a
 * per-item highlight, so the indicator travels between destinations instead of
 * blinking in and out.
 */
export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState<Indicator>({
    left: 0,
    width: 0,
    ready: false,
  });
  const listRef = useRef<HTMLUListElement>(null);
  const active = useActiveSection(sectionIds);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Measure the active link so the glass pane can slide to it. Measuring in
  // layout pixels (not transforms) keeps the motion frame-accurate.
  const measure = useCallback(() => {
    const list = listRef.current;
    if (!list) return;
    const link = list.querySelector<HTMLElement>(`[data-nav="${active}"]`);
    if (!link) return;
    setIndicator((prev) =>
      prev.left === link.offsetLeft && prev.width === link.offsetWidth && prev.ready
        ? prev
        : { left: link.offsetLeft, width: link.offsetWidth, ready: true },
    );
  }, [active]);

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
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } })
      .__lenis;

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
      {/* Scroll progress */}
      <div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[120] h-px bg-transparent"
      >
        <div
          className="h-full origin-left bg-linear-to-r from-electric via-electric-soft to-cyan transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <header className="fixed inset-x-0 top-0 z-[110] flex justify-center px-3 pt-3 sm:px-4 sm:pt-4">
        <nav
          aria-label="Primary"
          className={cn(
            "flex w-full max-w-[76rem] items-center justify-between gap-3 rounded-full px-3 py-2.5 transition-all duration-500 sm:px-4",
            scrolled
              ? "glass-nav"
              : "border border-transparent bg-white/[0.02] backdrop-blur-md",
          )}
        >
          {/* Logo */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-2.5 rounded-full pr-2 pl-1"
            aria-label={`${profile.displayName} — back to top`}
          >
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-xl border border-white/18 bg-linear-to-br from-electric/55 via-electric/22 to-cyan/32 shadow-[inset_0_1px_0_rgba(255,255,255,0.32)]">
              <span className="absolute inset-0 rounded-xl bg-electric/40 blur-md transition-opacity duration-500 sm:opacity-60 sm:group-hover:opacity-100" />
              <span className="font-display relative text-[0.95rem] font-bold text-white">
                S
              </span>
            </span>
            <span className="font-display text-[0.8rem] font-semibold tracking-[0.34em] text-white uppercase">
              {profile.displayName}
            </span>
          </a>

          {/* Desktop navigation */}
          <ul ref={listRef} className="relative hidden items-center gap-0.5 xl:flex">
            {/* Sliding active indicator */}
            <span
              aria-hidden
              className="absolute top-1/2 left-0 h-8 rounded-full border border-cyan/25 bg-cyan/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_10px_30px_-16px_rgba(56,225,255,0.9)] transition-[transform,width,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{
                width: indicator.width,
                transform: `translate3d(${indicator.left}px, -50%, 0)`,
                opacity: indicator.ready ? 1 : 0,
              }}
            />
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    data-nav={item.id}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-[0.8rem] font-medium transition-colors duration-300",
                      isActive ? "text-white" : "text-muted hover:text-white",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            {profile.cvUrl ? (
              <a
                href={profile.cvUrl}
                download
                className="sheen-sweep hidden h-10 items-center gap-2 rounded-full border border-white/25 bg-[linear-gradient(142deg,rgba(72,146,255,0.9)_0%,rgba(47,123,255,0.8)_45%,rgba(56,225,255,0.6)_100%)] px-4 text-[0.8rem] font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-all duration-300 hover:border-white/40 hover:shadow-[0_16px_40px_-18px_rgba(56,225,255,0.8)] sm:inline-flex"
              >
                <Icon name="download" className="size-4" />
                Download CV
              </a>
            ) : (
              <a
                href="#contact"
                className="glass glass-hover hidden h-10 items-center gap-2 rounded-full px-4 text-[0.8rem] font-medium text-white/90 sm:inline-flex"
              >
                <Icon name="send" className="size-4" />
                Get in Touch
              </a>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="grid size-10 place-items-center rounded-full border border-white/14 bg-white/[0.05] text-white transition-colors duration-300 hover:border-cyan/40 xl:hidden"
            >
              <Icon name={menuOpen ? "x" : "menu"} className="size-[1.15rem]" />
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
          className="absolute inset-0 bg-void/80 backdrop-blur-xl transition-opacity duration-400"
          style={{ opacity: menuOpen ? 1 : 0 }}
          onClick={() => setMenuOpen(false)}
          aria-hidden
        />
        <div
          className="glass-strong absolute inset-x-3 top-[4.6rem] rounded-3xl p-3 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] sm:inset-x-4"
          style={{
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(-14px)",
          }}
        >
          <ul className="flex flex-col">
            {navItems.map((item, index) => {
              const isActive = active === item.id;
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
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-4 py-3.5 text-[0.95rem] font-medium transition-colors duration-300",
                      isActive
                        ? "bg-cyan/10 text-white"
                        : "text-muted hover:bg-white/[0.04] hover:text-white",
                    )}
                  >
                    {item.label}
                    <Icon
                      name={isActive ? "circleDot" : "chevronRight"}
                      className={cn(
                        "size-4",
                        isActive ? "text-cyan" : "text-muted/60",
                      )}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          {profile.cvUrl ? (
            <a
              href={profile.cvUrl}
              download
              onClick={() => setMenuOpen(false)}
              className="sheen-sweep mt-2 flex h-12 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-[linear-gradient(142deg,rgba(72,146,255,0.9)_0%,rgba(47,123,255,0.8)_45%,rgba(56,225,255,0.6)_100%)] text-[0.9rem] font-medium text-white"
            >
              <Icon name="download" className="size-4" />
              Download CV
            </a>
          ) : null}
        </div>
      </div>
    </>
  );
}
