import type { Metadata } from "next";

import { SocialRail } from "@/components/layout/SocialRail";
import { Scene } from "@/components/three/Scene";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ambitionStatement, profile } from "@/data/profile";
import { canonicalFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: profile.about.intro,
  alternates: { canonical: canonicalFor("/about") },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About me"
        title={profile.brandStatement}
        description={profile.brandSupport}
        visual={<Scene name="artifact" className="h-full w-full" />}
      />

      {/* Identity frame + the full story */}
      <Section id="story" label="Background">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12">
          <Reveal>
            {/*
              A two-column glass portrait frame. No photograph has been supplied,
              so the frame holds an engraved identity plate rather than standing
              in as a picture of the person.
            */}
            <GlassCard material="crystal" className="overflow-hidden p-2.5">
              <div className="glass-smoked relative overflow-hidden rounded-[1.6rem] px-6 py-10">
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-x-0 -top-20 mx-auto h-44 w-2/3 rounded-full bg-gold/16 blur-[70px]"
                />
                <div className="relative flex flex-col items-center gap-4 text-center">
                  <span className="relative grid size-20 place-items-center overflow-hidden rounded-3xl border border-gold/45 bg-[linear-gradient(150deg,rgba(255,240,205,0.24)_0%,rgba(217,169,40,0.16)_45%,rgba(8,8,8,0.6)_100%)] shadow-[inset_0_1px_0_rgba(255,246,226,0.4)]">
                    <span
                      aria-hidden
                      className="absolute inset-0 rounded-3xl bg-gold/28 blur-lg"
                    />
                    <span className="font-serif relative text-[2.4rem] leading-none font-semibold text-gold-light">
                      S
                    </span>
                  </span>

                  <div className="space-y-1.5">
                    <p className="font-display text-xl font-semibold text-fg">
                      {profile.fullName}
                    </p>
                    <p className="font-mono text-[0.66rem] tracking-[0.24em] text-gold-light/85 uppercase">
                      {profile.professionalTitle}
                    </p>
                  </div>

                  <p className="font-serif text-lg leading-snug">
                    <span className="text-gradient">{profile.brandStatement}</span>
                  </p>

                  <dl className="mt-1 grid w-full gap-3 border-t border-gold/15 pt-5 text-left">
                    <div className="flex items-start gap-2.5">
                      <Icon
                        name="mapPin"
                        className="mt-0.5 size-4 shrink-0 text-gold/80"
                      />
                      <div>
                        <dt className="font-mono text-[0.58rem] tracking-[0.2em] text-muted uppercase">
                          Location
                        </dt>
                        <dd className="text-[0.82rem] text-fg/90">
                          {profile.location}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Icon
                        name="brain"
                        className="mt-0.5 size-4 shrink-0 text-gold/80"
                      />
                      <div>
                        <dt className="font-mono text-[0.58rem] tracking-[0.2em] text-muted uppercase">
                          Specialisation
                        </dt>
                        <dd className="text-[0.82rem] text-fg/90">
                          {profile.specialisation}
                        </dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Icon
                        name="mail"
                        className="mt-0.5 size-4 shrink-0 text-gold/80"
                      />
                      <div>
                        <dt className="font-mono text-[0.58rem] tracking-[0.2em] text-muted uppercase">
                          Email
                        </dt>
                        <dd className="text-[0.82rem]">
                          <a
                            href={`mailto:${profile.email}`}
                            className="text-fg/90 transition-colors duration-300 hover:text-gold-light"
                          >
                            {profile.email}
                          </a>
                        </dd>
                      </div>
                    </div>
                  </dl>

                  <div className="pt-1">
                    <SocialRail orientation="horizontal" />
                  </div>
                </div>
              </div>
            </GlassCard>
          </Reveal>

          <div className="flex flex-col gap-6">
            <Reveal className="flex flex-col gap-4">
              <span className="inline-flex items-center gap-3 font-mono text-[0.66rem] tracking-[0.3em] text-muted uppercase">
                <span className="text-gold-light">01</span>
                <span aria-hidden className="h-px w-9 bg-gold/45" />
                Who I am
              </span>
              <p className="font-display text-xl leading-snug font-medium text-fg/95 sm:text-2xl">
                {profile.about.intro}
              </p>
            </Reveal>

            <Reveal delay={0.06} className="flex flex-col gap-4">
              {profile.about.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-[0.92rem] leading-relaxed text-muted"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Focus areas */}
      <Section id="focus" label="Focus areas">
        <SectionHeading
          eyebrow="Focus areas"
          title="Where the work"
          highlight="concentrates."
          icon="target"
          face="serif"
        />

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {profile.about.focusAreas.map((area, index) => (
            <li key={area.title}>
              <GlassCard
                material={index % 2 === 0 ? "frosted" : "smoked"}
                interactive
                className="flex h-full flex-col gap-3 p-5"
              >
                <span className="font-mono text-[0.64rem] tracking-[0.24em] text-gold/85">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-[1rem] font-semibold text-fg">
                  {area.title}
                </h3>
                <p className="text-[0.82rem] leading-relaxed text-muted">
                  {area.description}
                </p>
              </GlassCard>
            </li>
          ))}
        </ul>
      </Section>

      {/* Objective and ambition */}
      <Section id="objective" label="Objective and ambition">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal>
            <GlassCard material="liquid" className="flex h-full flex-col gap-4 p-6 sm:p-8">
              <span className="inline-flex items-center gap-2.5 font-mono text-[0.64rem] tracking-[0.26em] text-muted uppercase">
                <Icon name="target" className="size-3.5 text-gold" />
                Career objective
              </span>
              <p className="text-[0.92rem] leading-relaxed text-fg/85">
                {profile.careerObjective}
              </p>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08}>
            <GlassCard material="metal" className="flex h-full flex-col gap-4 p-6 sm:p-8">
              <span className="inline-flex items-center gap-2.5 font-mono text-[0.64rem] tracking-[0.26em] text-muted uppercase">
                <Icon name="rocket" className="size-3.5 text-gold" />
                {ambitionStatement.title}
              </span>
              <p className="text-[0.92rem] leading-relaxed text-fg/85">
                {ambitionStatement.body}
              </p>
              <MagneticButton
                href="/experience"
                variant="tertiary"
                icon="arrowRight"
                className="mt-auto self-start"
              >
                See the journey behind it
              </MagneticButton>
            </GlassCard>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
