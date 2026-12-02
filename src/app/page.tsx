import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Compass,
  Hammer,
  Play,
  Sofa,
} from "lucide-react";

import { GlassTiltCard } from "@/components/GlassTiltCard";
import { HeroCanvasWrapper } from "@/components/HeroCanvasWrapper";
import { HomeLandingSections } from "@/components/HomeLandingSections";
import { LiquidAtmosphere } from "@/components/LiquidAtmosphere";
import { MagneticButton } from "@/components/MagneticButton";
import { Reveal } from "@/components/Reveal";
import { createPageMetadata } from "@/lib/seo";
import {
  SERVICE_PILLARS,
  STUDIO_CREDENTIALS,
  STUDIO_INFO,
} from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: STUDIO_INFO.displayName,
  description: `${STUDIO_INFO.tagline} ${STUDIO_INFO.description}`,
  path: "/",
  image: "/images/hero-horizon.jpg",
  imageAlt: "SkyOzark — Designing Spaces That Inspire Living",
});

const SERVICE_ICONS = {
  compass: Compass,
  sofa: Sofa,
  building: Building2,
  hammer: Hammer,
} as const;

export default function HomePage() {
  return (
    <>
      <section
        id="top"
        className="home-screen relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian px-0 pb-5 pt-24 sm:pb-8 sm:pt-28"
      >
      <HeroCanvasWrapper />
      <LiquidAtmosphere />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-bronze/12 blur-[150px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-10 top-1/3 h-72 w-72 rounded-full bg-ivory/6 blur-[130px]"
      />

      <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1200px] items-center gap-8 px-5 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:-translate-y-4">
          <Reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze sm:text-[11px]">
              Architecture <span aria-hidden="true">·</span> Construction
            </p>
            <h1 className="mt-4 max-w-[580px] font-serif text-4xl font-normal leading-[1.03] text-ivory sm:text-6xl lg:text-[3.75rem]">
              Designing Spaces That{" "}
              <span className="italic text-bronze">Inspire Living</span>
            </h1>
            <p className="mt-5 max-w-[440px] text-sm leading-relaxed text-stone sm:text-base">
              Modern architecture. Timeless elegance. Built for a better
              tomorrow.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
              <MagneticButton>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-bronze px-5 py-3 text-xs font-semibold tracking-wide text-obsidian shadow-[0_14px_36px_-8px_rgba(214,180,122,0.55)] transition-all duration-300 hover:bg-ivory active:scale-[0.98] sm:px-6 sm:py-3.5"
                >
                  <span>Explore Projects</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>
              <Link
                href="/about"
                className="ios-pill group inline-flex items-center gap-3 rounded-full py-2 pl-2.5 pr-5 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-bronze/20 text-bronze transition-colors group-hover:bg-bronze group-hover:text-obsidian">
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                </span>
                <span>Our Studio Story</span>
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="hidden flex-col items-end gap-1.5 lg:col-span-5 lg:flex lg:translate-y-20 lg:pr-14">
          {STUDIO_CREDENTIALS.map((item, index) => (
            <Reveal key={item.label} delay={0.1 + index * 0.07}>
              <GlassTiltCard className="ios-glass-strong flex min-h-[78px] w-[252px] items-center justify-between rounded-[22px] px-4 py-2">
                <div>
                  <span className="font-serif text-xl text-ivory">
                    {item.value}
                  </span>
                  <p className="mt-0.5 text-xs font-medium text-ivory/95">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-[10px] text-stone">{item.detail}</p>
                </div>
                <span className="ios-pill inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ivory/90">
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </GlassTiltCard>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto mb-2 w-full max-w-[936px] px-5 sm:px-0">
        <Reveal delay={0.18}>
          <div className="ios-glass-strong rounded-[24px] p-3 sm:px-5 sm:py-2.5">
            <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
              Our Expertise
            </p>
            <div className="grid grid-cols-2 gap-1 sm:grid-cols-4 sm:gap-0">
              {SERVICE_PILLARS.map((service, index) => {
                const Icon = SERVICE_ICONS[service.icon];

                return (
                  <Link
                    key={service.id}
                    href={service.href}
                    className={`group flex items-center gap-2.5 rounded-xl px-2 py-2 transition-colors hover:bg-white/[0.05] sm:rounded-none sm:px-4 ${
                      index % 2 === 0 ? "border-r border-white/10" : ""
                    } sm:border-r sm:border-white/20 sm:last:border-r-0`}
                  >
                    <span className="ios-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-bronze transition-colors group-hover:bg-bronze group-hover:text-obsidian">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="text-[10px] font-medium leading-tight text-ivory transition-colors group-hover:text-bronze sm:text-[11px]">
                      {service.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
      </section>
      <HomeLandingSections />
    </>
  );
}
