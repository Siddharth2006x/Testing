import Link from "next/link";

import { Scene } from "@/components/three/Scene";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Section } from "@/components/ui/Section";
import { navItems } from "@/data/nav";

/**
 * The custom 404.
 *
 * `not-found.tsx` renders inside the root layout, so it inherits the whole
 * shell — navigation, footer, glass materials. Next emits it as `out/404.html`,
 * which is exactly the file GitHub Pages serves for an unknown path.
 */
export default function NotFound() {
  return (
    <Section
      id="not-found"
      label="Page not found"
      className="pt-36 pb-24 sm:pt-40 md:pt-44"
    >
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <span
          aria-hidden
          className="pointer-events-none absolute -top-16 size-[26rem] rounded-full bg-gold/10 blur-[110px]"
        />

        <p className="relative font-mono text-[0.66rem] font-medium tracking-[0.34em] text-gold-light/85 uppercase">
          Error 404 — nothing at this address
        </p>

        {/* The floating glass portal, with the numerals engraved across it. */}
        <div className="relative mt-3 h-[15rem] w-full sm:h-[19rem]">
          <Scene name="artifact" className="h-full w-full" />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 grid place-items-center"
          >
            <span className="text-gradient font-serif text-[5.5rem] leading-none font-semibold sm:text-[7.5rem]">
              404
            </span>
          </span>
        </div>

        <h1 className="font-display relative text-2xl font-semibold text-balance text-fg sm:text-3xl">
          This portal leads nowhere.
        </h1>

        <p className="relative mt-4 max-w-xl text-[0.9rem] leading-relaxed text-muted">
          The page you were looking for does not exist — it may have been
          renamed, or the link that brought you here may be out of date. Both
          routes back are below.
        </p>

        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
          <MagneticButton href="/" size="lg" icon="arrowRight" iconPosition="left">
            Return Home
          </MagneticButton>
          <MagneticButton
            href="/projects"
            variant="secondary"
            size="lg"
            icon="boxes"
            iconPosition="left"
          >
            Explore Projects
          </MagneticButton>
        </div>

        <nav
          aria-label="All pages"
          className="relative mt-10 flex flex-wrap justify-center gap-2.5"
        >
          {navItems
            .filter((item) => item.id !== "home")
            .map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="glass glass-hover rounded-full px-4 py-2 text-[0.8rem] text-muted transition-colors duration-300 hover:text-gold-light"
              >
                {item.label}
              </Link>
            ))}
        </nav>
      </div>
    </Section>
  );
}
