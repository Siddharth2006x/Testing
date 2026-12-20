import type { Metadata } from "next";
import Link from "next/link";

import { SocialRail } from "@/components/layout/SocialRail";
import { Scene } from "@/components/three/Scene";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TechLogo } from "@/components/ui/TechLogo";
import { documentedProjects, projectCategories } from "@/data/projects";
import { journey } from "@/data/journey";
import { projectPath } from "@/data/nav";
import { profile } from "@/data/profile";
import { skillCategories } from "@/data/skills";
import { SITE_CANONICAL } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: SITE_CANONICAL },
};

/** The numbered section marker used across the page ("01 / About me"). */
function SectionMark({ index, label }: { index: string; label: string }) {
  return (
    <span className="inline-flex items-center gap-3 font-mono text-[0.66rem] tracking-[0.3em] text-muted uppercase">
      <span className="text-gold-light">{index}</span>
      <span aria-hidden className="h-px w-9 bg-gold/45" />
      {label}
    </span>
  );
}

const featured = documentedProjects.slice(0, 3);

export default function HomePage() {
  return (
    <>
      {/* ---------------------------------------------------------------- *
       * Hero
       * ---------------------------------------------------------------- */}
      <section className="relative mx-auto w-full max-w-[86rem] px-4 pt-28 pb-4 sm:px-6 sm:pt-32 lg:pt-36">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-8">
          <div className="flex flex-col gap-6">
            <Reveal className="flex flex-col gap-6">
              <span className="glass inline-flex w-fit items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[0.64rem] tracking-[0.26em] text-gold-light/90 uppercase">
                <Icon name="sparkles" className="size-3.5 text-gold" />
                {profile.hero.eyebrow}
              </span>

              <h1 className="font-display text-[2.5rem] leading-[1.02] font-semibold text-balance sm:text-6xl lg:text-[4.2rem]">
                <span className="text-gradient">{profile.hero.heading}</span>
              </h1>

              <p className="font-display flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base font-medium text-fg/88 sm:text-lg lg:text-xl">
                {profile.roles.map((role, index) => (
                  <span key={role} className="inline-flex items-center gap-2.5">
                    {index > 0 ? (
                      <span aria-hidden className="text-gold/60">
                        |
                      </span>
                    ) : null}
                    {role}
                  </span>
                ))}
              </p>

              <p className="max-w-xl text-[0.95rem] leading-relaxed text-muted sm:text-base">
                {profile.hero.description}
              </p>
            </Reveal>

            <Reveal delay={0.08} className="flex flex-wrap items-center gap-3">
              <MagneticButton
                href={profile.hero.primaryCta.href}
                size="lg"
                icon="arrowRight"
              >
                {profile.hero.primaryCta.label}
              </MagneticButton>
              <MagneticButton
                href={profile.hero.secondaryCta.href}
                size="lg"
                variant="secondary"
                icon="download"
                iconPosition="left"
              >
                {profile.hero.secondaryCta.label}
              </MagneticButton>
            </Reveal>

            <Reveal
              delay={0.14}
              className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2"
            >
              <span className="inline-flex items-center gap-2 text-[0.82rem] text-muted">
                <Icon name="mapPin" className="size-4 text-gold/80" />
                {profile.location}
              </span>
              <span className="inline-flex items-center gap-2 text-[0.82rem] text-muted">
                <Icon name="circleDot" className="size-4 text-gold/80" />
                {profile.availability}
              </span>
            </Reveal>
          </div>

          <Reveal
            delay={0.1}
            className="relative h-[20rem] sm:h-[26rem] lg:h-[34rem]"
          >
            <Scene name="hero" className="h-full w-full" />
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- *
       * 01 About / 02 Selected projects — the band under the hero
       * ---------------------------------------------------------------- */}
      <Section id="about-preview" label="About and selected projects">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal className="flex flex-col gap-5">
            <SectionMark index="01" label="About me" />

            <GlassCard material="crystal" className="flex flex-col gap-4 p-6 sm:p-7">
              <h2 className="font-serif text-3xl leading-tight font-semibold sm:text-4xl">
                <span className="text-gradient">{profile.fullName}</span>
              </h2>
              <p className="text-[0.9rem] leading-relaxed text-muted">
                {profile.about.intro}
              </p>
              <p className="font-display text-[0.82rem] tracking-[0.18em] text-gold-light/85 uppercase">
                {profile.brandStatement}
              </p>
              <MagneticButton
                href="/about"
                variant="tertiary"
                icon="arrowRight"
                className="mt-1 self-start"
              >
                Read the full story
              </MagneticButton>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <SectionMark index="02" label="Selected projects" />
              <MagneticButton
                href="/projects"
                variant="tertiary"
                icon="arrowRight"
              >
                All {projectCategories.length - 1} categories
              </MagneticButton>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {featured.map((project) => (
                <li key={project.id}>
                  <Link
                    href={projectPath(project.id)}
                    className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <GlassCard
                      material="smoked"
                      interactive
                      className="flex h-full flex-col gap-3 p-5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-[0.66rem] tracking-[0.24em] text-gold/85">
                          {project.index}
                        </span>
                        <span className="rounded-full border border-gold/25 bg-gold/10 px-2.5 py-1 text-[0.6rem] tracking-[0.12em] text-gold-light/90 uppercase">
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-display text-[1.05rem] leading-snug font-semibold text-fg transition-colors duration-300 group-hover:text-gold-light">
                        {project.title}
                      </h3>
                      <p className="text-[0.8rem] leading-relaxed text-muted">
                        {project.summary}
                      </p>

                      <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                        {project.stack.slice(0, 4).map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[0.6rem] text-muted"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </GlassCard>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- *
       * 03 Skills
       * ---------------------------------------------------------------- */}
      <Section id="skills-preview" label="Technical arsenal">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-3">
            <SectionMark index="03" label="Technical arsenal" />
            <h2 className="font-display max-w-2xl text-3xl leading-tight font-semibold sm:text-4xl">
              Six areas of practice, each one earned rather than claimed.
            </h2>
          </div>
          <MagneticButton href="/skills" variant="tertiary" icon="arrowRight">
            Open the arsenal
          </MagneticButton>
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <li key={category.id}>
              <Link
                href="/skills"
                className="group block h-full rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <GlassCard
                  material="frosted"
                  interactive
                  className="flex h-full flex-col gap-3 p-5"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-2xl border border-gold/25 bg-gold/10 text-gold-light">
                      <Icon name={category.icon} className="size-4.5" />
                    </span>
                    <h3 className="font-display text-[0.98rem] font-semibold text-fg transition-colors duration-300 group-hover:text-gold-light">
                      {category.title}
                    </h3>
                  </div>

                  <p className="text-[0.8rem] leading-relaxed text-muted">
                    {category.description}
                  </p>

                  <ul className="mt-auto flex flex-wrap gap-2 pt-2">
                    {category.items.map((item) => (
                      <li key={item.name} className="inline-flex items-center gap-1.5">
                        <TechLogo name={item.logo} className="size-4" />
                        <span className="font-mono text-[0.62rem] text-muted">
                          {item.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------------------------------------------------------- *
       * 04 Journey
       * ---------------------------------------------------------------- */}
      <Section id="journey-preview" label="My journey">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center">
          <Reveal className="flex flex-col gap-5">
            <SectionMark index="04" label="My journey" />
            <h2 className="font-serif text-4xl leading-[1.05] font-semibold sm:text-5xl">
              <span className="text-gradient">My Journey</span>
            </h2>
            <p className="max-w-md text-[0.92rem] leading-relaxed text-muted">
              Learning, building and evolving through technology — the academic
              record and the learning experiences that sit behind the work.
            </p>
            <MagneticButton href="/experience" variant="tertiary" icon="arrowRight">
              See the full timeline
            </MagneticButton>
          </Reveal>

          <Reveal delay={0.08}>
            <ol className="relative flex flex-col gap-4 border-l border-gold/20 pl-6">
              {journey.map((entry) => (
                <li key={entry.id} className="relative">
                  <span
                    aria-hidden
                    className="absolute top-6 -left-[1.72rem] size-2.5 rounded-full bg-gold shadow-[0_0_0_4px_rgba(217,169,40,0.16)]"
                  />
                  <GlassCard material="liquid" className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[0.68rem] tracking-[0.18em] text-gold-light/90">
                        {entry.period}
                      </span>
                      <span className="rounded-full border border-gold/22 bg-gold/8 px-2.5 py-0.5 text-[0.58rem] tracking-[0.12em] text-muted uppercase">
                        {entry.kindLabel}
                      </span>
                    </div>
                    <h3 className="font-display mt-2 text-[0.98rem] leading-snug font-semibold text-fg">
                      {entry.title}
                    </h3>
                    <p className="text-[0.78rem] text-muted">{entry.institution}</p>
                  </GlassCard>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      {/* ---------------------------------------------------------------- *
       * Closing invitation
       * ---------------------------------------------------------------- */}
      <Section id="invitation" label="Get in touch">
        <Reveal>
          <GlassCard
            material="metal"
            className="relative overflow-hidden px-6 py-10 text-center sm:px-12 sm:py-14"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-56 w-2/3 rounded-full bg-gold/12 blur-[90px]"
            />
            <span className="font-mono text-[0.66rem] tracking-[0.32em] text-gold-light/85 uppercase">
              Contact me
            </span>
            <h2 className="font-serif mx-auto mt-4 max-w-3xl text-balance text-3xl leading-[1.06] font-semibold sm:text-5xl">
              <span className="text-gradient">
                Let&rsquo;s Build Something Extraordinary.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-[0.92rem] leading-relaxed text-muted">
              Have an idea, project or opportunity? Let&rsquo;s connect.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton href="/contact" size="lg" icon="send" iconPosition="left">
                Start a conversation
              </MagneticButton>
              <MagneticButton
                href={`mailto:${profile.email}`}
                variant="secondary"
                size="lg"
                icon="mail"
                iconPosition="left"
              >
                {profile.email}
              </MagneticButton>
            </div>

            <div className="mt-8 flex justify-center">
              <SocialRail orientation="horizontal" />
            </div>
          </GlassCard>
        </Reveal>
      </Section>
    </>
  );
}
