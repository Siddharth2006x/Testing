"use client";

import dynamic from "next/dynamic";

import { useIntro } from "@/components/providers/AppProviders";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { useQualityTier } from "@/lib/utils";

/** Three.js is kept out of the initial bundle and loaded after the shell. */
const HologramScene = dynamic(
  () =>
    import("@/components/three/scenes/HologramScene").then((m) => m.HologramScene),
  { ssr: false },
);

export function About() {
  const quality = useQualityTier();
  const { ready } = useIntro();

  return (
    <Section id="about" labelledBy="about-heading">
      <SectionHeading
        id="about-heading"
        eyebrow="About Me"
        title="A student engineer building"
        highlight="intelligent systems"
        description={profile.about.intro}
        icon="brain"
      />

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        {/* Floating holographic display */}
        <Reveal className="order-2 lg:order-1">
          <div className="relative">
            <div className="glass relative aspect-[4/3.4] overflow-hidden rounded-[2rem] p-2 sm:aspect-[4/3]">
              <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-[radial-gradient(120%_100%_at_50%_10%,#0a1730_0%,#04070f_70%)]">
                <HologramScene quality={quality} />

                {/* Corner HUD marks */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-3 left-3 size-6 border-t border-l border-cyan/40"
                />
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-3 bottom-3 size-6 border-r border-b border-cyan/40"
                />
                <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[0.6rem] tracking-[0.24em] text-cyan/70 uppercase">
                  holographic interface
                </span>
                <span className="pointer-events-none absolute top-3 right-4 font-mono text-[0.6rem] tracking-[0.24em] text-muted/70 uppercase">
                  {ready ? "online" : "booting"}
                </span>
              </div>
            </div>

            <p className="mt-3 text-[0.72rem] text-muted/70">
              The display above is a decorative 3D artwork, not a running
              application or live dataset.
            </p>
          </div>
        </Reveal>

        {/* Narrative */}
        <Reveal className="order-1 space-y-5 lg:order-2" stagger={0.08}>
          {profile.about.paragraphs.map((paragraph) => (
            <p
              key={paragraph.slice(0, 24)}
              className="text-sm leading-relaxed text-muted sm:text-[0.95rem]"
            >
              {paragraph}
            </p>
          ))}

          <div className="glass flex flex-col gap-3 rounded-3xl p-5">
            <p className="flex items-center gap-2 font-mono text-[0.66rem] tracking-[0.22em] text-cyan uppercase">
              <Icon name="target" className="size-3.5" />
              Career Objective
            </p>
            <p className="text-sm leading-relaxed text-muted">
              {profile.careerObjective}
            </p>
          </div>
        </Reveal>
      </div>

      {/* Focus areas */}
      <Reveal className="mt-14" stagger={0.09}>
        <h3 className="font-mono text-[0.68rem] tracking-[0.26em] text-muted uppercase">
          Focus Areas
        </h3>
      </Reveal>

      <ul className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {profile.about.focusAreas.map((area, index) => (
          <Reveal as="li" key={area.title} delay={index * 0.06} className="h-full">
            <article className="glass glass-hover flex h-full flex-col gap-3 rounded-3xl p-5">
              <span className="grid size-11 place-items-center rounded-2xl border border-cyan/20 bg-electric/10">
                <Icon
                  name={["brain", "code", "workflow", "cpu"][index] ?? "sparkles"}
                  className="size-5 text-cyan"
                />
              </span>
              <h4 className="font-display text-[1.02rem] font-semibold text-white">
                {area.title}
              </h4>
              <p className="text-[0.83rem] leading-relaxed text-muted">
                {area.description}
              </p>
            </article>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
