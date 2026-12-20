"use client";

import dynamic from "next/dynamic";
import { useLayoutEffect, useRef } from "react";

import { useIntro } from "@/components/providers/AppProviders";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile } from "@/data/profile";
import { gsap } from "@/lib/gsap";
import { useQualityTier } from "@/lib/utils";

/** Three.js is kept out of the initial bundle and loaded after the shell. */
const HeroScene = dynamic(
  () => import("@/components/three/scenes/HeroScene").then((m) => m.HeroScene),
  { ssr: false },
);

const passionAreas = [
  { icon: "brain", label: "Artificial Intelligence" },
  { icon: "chart", label: "Machine Learning" },
  { icon: "layout", label: "Web Development" },
  { icon: "workflow", label: "AI Automation" },
];

export function Hero() {
  const rootRef = useRef<HTMLDivElement>(null);
  const quality = useQualityTier();
  const { ready, reduced } = useIntro();

  // Cinematic entrance: the copy resolves once the boot overlay has finished.
  useLayoutEffect(() => {
    const node = rootRef.current;
    if (!node) return;

    const targets = node.querySelectorAll<HTMLElement>("[data-hero]");
    if (!targets.length) return;

    if (reduced) {
      gsap.set(targets, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(targets, { opacity: 0, y: 28 });
      if (!ready) return;
      gsap.to(targets, {
        opacity: 1,
        y: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.075,
        delay: 0.12,
      });
    }, node);

    return () => ctx.revert();
  }, [ready, reduced]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-32 pb-20 sm:pt-36 lg:pb-24"
    >
      {/* 3D layer — decorative, never the only source of information. */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <HeroScene quality={quality} />
      </div>

      {/* Legibility scrim so the copy always stays readable over the scene. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_8%_45%,rgba(2,4,11,0.92)_0%,rgba(2,4,11,0.7)_38%,rgba(2,4,11,0.08)_68%,transparent_100%)] lg:bg-[linear-gradient(100deg,rgba(2,4,11,0.94)_0%,rgba(2,4,11,0.72)_34%,rgba(2,4,11,0.2)_56%,transparent_78%)]"
      />

      <div className="relative mx-auto w-full max-w-[80rem] px-5 sm:px-8">
        <div ref={rootRef} className="max-w-2xl">
          {/* Eyebrow */}
          <div data-reveal data-hero className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.07] px-3.5 py-1.5 text-[0.68rem] font-medium tracking-[0.24em] text-cyan uppercase">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan/70" />
                <span className="relative inline-flex size-1.5 rounded-full bg-cyan" />
              </span>
              {profile.hero.eyebrow}
            </span>
            <span className="hidden items-center gap-1.5 text-[0.7rem] text-muted sm:inline-flex">
              <Icon name="mapPin" className="size-3.5 text-cyan/70" />
              {profile.location.split(",").slice(-2).join(",").trim()}
            </span>
          </div>

          {/* Name */}
          <h1 id="hero-heading" className="mt-6">
            <span
              data-reveal
              data-hero
              className="block font-mono text-[clamp(0.85rem,2.2vw,1.15rem)] font-medium tracking-[0.44em] text-muted uppercase"
            >
              Hello, I&apos;m
            </span>
            <span
              data-reveal
              data-hero
              className="mt-3 block font-display text-[clamp(3.1rem,12vw,6.8rem)] leading-[0.9] font-bold tracking-[-0.035em] text-balance"
            >
              <span className="text-gradient">{profile.hero.heading}</span>
            </span>
          </h1>

          {/* Tagline */}
          <p
            data-reveal
            data-hero
            className="mt-6 text-[clamp(1.05rem,2.6vw,1.55rem)] leading-snug font-medium text-balance text-white/90"
          >
            Engineering Intelligence.{" "}
            <span className="text-gradient-soft">Building the Future.</span>
          </p>

          {/* Identity + description */}
          <p
            data-reveal
            data-hero
            className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[0.78rem] tracking-wide text-muted sm:text-[0.84rem]"
          >
            <span>{profile.secondaryTitle}</span>
            <span aria-hidden className="text-cyan/50">
              /
            </span>
            <span>{profile.specialisation}</span>
          </p>

          <p
            data-reveal
            data-hero
            className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base"
          >
            {profile.hero.description}
          </p>

          {/* Calls to action */}
          <div
            data-reveal
            data-hero
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticButton
              href={profile.hero.primaryCta.href}
              size="lg"
              icon="rocket"
              iconPosition="left"
            >
              Explore My Work
            </MagneticButton>
            <MagneticButton
              href={profile.hero.secondaryCta.href}
              variant="glass"
              size="lg"
              icon="send"
              iconPosition="left"
            >
              Let&apos;s Connect
            </MagneticButton>
          </div>
        </div>

        {/* Identity cards */}
        <div
          data-reveal
          data-hero
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:max-w-[44rem]"
        >
          <GlassCard interactive className="flex items-center gap-4 p-5">
            <span className="relative grid size-14 shrink-0 place-items-center rounded-2xl border border-cyan/25 bg-linear-to-br from-electric/30 via-electric/10 to-cyan/20">
              <span className="absolute inset-0 animate-pulse-glow rounded-2xl bg-electric/25 blur-lg" />
              <Icon name="graduation" className="relative size-6 text-cyan" />
            </span>
            <div>
              <p className="font-display text-[1.02rem] font-semibold text-white">
                B.E. AI &amp; ML
              </p>
              <p className="text-[0.82rem] text-muted">Engineering Student</p>
            </div>
          </GlassCard>

          <GlassCard interactive className="p-5">
            <p className="flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.22em] text-cyan uppercase">
              <Icon name="sparkles" className="size-3.5" />
              Passion For
            </p>
            <ul className="mt-3 grid gap-2">
              {passionAreas.map((area) => (
                <li
                  key={area.label}
                  className="flex items-center gap-2.5 text-[0.83rem] text-muted"
                >
                  <Icon name={area.icon} className="size-4 shrink-0 text-electric-soft" />
                  {area.label}
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        data-reveal
        data-hero
        href="#about"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 rounded-full px-4 py-2 text-[0.68rem] tracking-[0.24em] text-muted uppercase transition-colors duration-300 hover:text-white sm:flex"
        aria-label="Scroll to the About section"
      >
        <span className="font-mono">Scroll Down</span>
        <span className="grid size-8 place-items-center rounded-full border border-white/12 bg-white/[0.04] transition-colors duration-300 group-hover:border-cyan/45">
          <Icon
            name="arrowDown"
            className="size-3.5 text-cyan transition-transform duration-300 group-hover:translate-y-0.5"
          />
        </span>
      </a>
    </section>
  );
}
