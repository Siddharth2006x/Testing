"use client";

import { useEffect, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { navItems } from "@/data/nav";
import { profile } from "@/data/profile";
import { cn, useActiveSection, useScrollProgress } from "@/lib/utils";

const sectionIds = navItems.map((item) => item.id);

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[110] flex justify-center px-3 pt-3 transition-all duration-500 sm:px-4 sm:pt-4",
        )}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "flex w-full max-w-[74rem] items-center justify-between gap-3 rounded-full px-3 py-2.5 transition-all duration-500 sm:px-4",
            scrolled
              ? "glass-strong shadow-[0_20px_60px_-32px_rgba(0,0,0,0.95)]"
              : "border border-transparent bg-white/[0.02] backdrop-blur-md",
          )}
        >
          {/* Logo */}
          <a
            href="#home"
            className="group flex shrink-0 items-center gap-2.5 rounded-full pr-2 pl-1"
            aria-label={`${profile.displayName} — back to top`}
          >
            <span className="relative grid size-9 place-items-center rounded-xl border border-cyan/30 bg-linear-to-br from-electric/45 via-electric/20 to-cyan/25">
              <span className="absolute inset-0 rounded-xl bg-electric/40 blur-md transition-opacity duration-500 group-hover:opacity-100 sm:opacity-60" />
              <span className="font-display relative text-[0.95rem] font-bold text-white">
                S
              </span>
            </span>
            <span className="font-display text-[0.8rem] font-semibold tracking-[0.34em] text-white uppercase">
              {profile.displayName}
            </span>
          </a>

          {/* Desktop navigation */}
          <ul className="hidden items-center gap-0.5 xl:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "relative block rounded-full px-3.5 py-2 text-[0.8rem] font-medium transition-colors duration-300",
                      isActive ? "text-white" : "text-muted hover:text-white",
                    )}
                  >
                    {isActive ? (
                      <span
                        aria-hidden
                        className="absolute inset-0 rounded-full border border-cyan/35 bg-cyan/10"
                      />
                    ) : null}
                    <span className="relative">{item.label}</span>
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
                className="hidden h-10 items-center gap-2 rounded-full border border-electric/50 bg-linear-to-r from-electric/80 to-cyan/60 px-4 text-[0.8rem] font-medium text-white transition-all duration-300 hover:border-cyan/70 hover:shadow-[0_16px_40px_-18px_rgba(56,225,255,0.8)] sm:inline-flex"
              >
                <Icon name="download" className="size-4" />
                Download CV
              </a>
            ) : (
              <a
                href="#contact"
                className="hidden h-10 items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] px-4 text-[0.8rem] font-medium text-white/90 transition-all duration-300 hover:border-cyan/45 hover:text-white sm:inline-flex"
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
              className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/[0.05] text-white transition-colors duration-300 hover:border-cyan/40 xl:hidden"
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
          className="glass-strong absolute inset-x-3 top-[4.6rem] rounded-3xl p-3 transition-all duration-400 sm:inset-x-4"
          style={{
            opacity: menuOpen ? 1 : 0,
            transform: menuOpen ? "translateY(0)" : "translateY(-12px)",
          }}
        >
          <ul className="flex flex-col">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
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
              className="mt-2 flex h-12 items-center justify-center gap-2 rounded-2xl border border-electric/50 bg-linear-to-r from-electric/80 to-cyan/60 text-[0.9rem] font-medium text-white"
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
