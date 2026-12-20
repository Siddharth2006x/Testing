import type { Metadata } from "next";

import { Scene } from "@/components/three/Scene";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  educationEntries,
  journey,
  journeyNote,
  professionalEntries,
} from "@/data/journey";
import type { JourneyEntry } from "@/data/journey";
import { canonicalFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Experience & Education",
  description:
    "My journey — the verified academic record and every completed learning experience, in chronological order.",
  alternates: { canonical: canonicalFor("/experience") },
};

/** One node on the golden timeline. */
function TimelineEntry({ entry }: { entry: JourneyEntry }) {
  const isEducation = entry.kind === "education";

  return (
    <li className="relative pb-5 pl-9 last:pb-0 sm:pl-11">
      {/* The rail itself — one continuous gilded thread. */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-px bg-linear-to-b from-gold/45 via-gold/16 to-transparent"
      />
      <span
        aria-hidden
        className="absolute top-7 left-0 size-3 -translate-x-1/2 rounded-full border border-gold/60 bg-obsidian"
      >
        <span className="absolute inset-[3px] rounded-full bg-gold-light shadow-[0_0_10px_rgba(255,201,74,0.85)]" />
      </span>

      <GlassCard
        material={isEducation ? "frosted" : "smoked"}
        interactive
        className="flex gap-4 p-5 sm:p-6"
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-mono text-[0.7rem] tracking-[0.16em] text-gold-light">
              {entry.period}
            </span>
            <span className="ml-auto rounded-full border border-gold/22 bg-gold/8 px-2.5 py-1 font-mono text-[0.55rem] tracking-[0.16em] text-gold-light/85 uppercase">
              {entry.kindLabel}
            </span>
          </div>

          <h2 className="font-display text-[1.05rem] leading-snug font-semibold text-fg">
            {entry.title}
          </h2>

          {entry.institution ? (
            <p className="text-[0.85rem] text-fg/80">{entry.institution}</p>
          ) : null}

          <p className="text-[0.83rem] leading-relaxed text-muted">
            {entry.detail}
          </p>

          {entry.result ? (
            <p className="mt-1 inline-flex w-fit items-center gap-2 rounded-xl border border-gold/20 bg-gold/6 px-3 py-1.5 font-mono text-[0.6rem] tracking-[0.12em] text-gold-light/90 uppercase">
              {entry.result.label}
              <span className="text-[0.72rem] tracking-normal text-fg normal-case">
                {entry.result.value}
              </span>
            </p>
          ) : null}
        </div>

        <span
          aria-hidden
          className="grid size-11 shrink-0 place-items-center self-start rounded-2xl border border-gold/28 bg-gold/10 text-gold-light"
        >
          <Icon name={entry.icon} className="size-5" />
        </span>
      </GlassCard>
    </li>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="glass-smoked rounded-2xl px-4 py-3.5">
      <dt className="font-mono text-[0.56rem] tracking-[0.2em] text-muted uppercase">
        {label}
      </dt>
      <dd className="font-display mt-1 text-2xl font-semibold text-gold-light">
        {String(value).padStart(2, "0")}
      </dd>
    </div>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Experience and education"
        title="My Journey."
        description="Learning, building and evolving through technology."
        visual={<Scene name="artifact" className="h-full w-full" />}
      />

      <Section id="timeline" label="Timeline" className="pt-6 md:pt-10">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-14">
          <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
            <SectionHeading
              eyebrow="Chronological record"
              title="Every step, in"
              highlight="order."
              icon="graduation"
              face="serif"
            />

            <p className="max-w-xl text-[0.88rem] leading-relaxed text-muted">
              {journeyNote}
            </p>

            <dl className="grid grid-cols-2 gap-3">
              <Stat label="Academic records" value={educationEntries.length} />
              <Stat
                label="Professional learning"
                value={professionalEntries.length}
              />
            </dl>

            <div className="flex flex-wrap items-center gap-3">
              <MagneticButton
                href="/certifications"
                icon="award"
                iconPosition="left"
              >
                See the credentials
              </MagneticButton>
              <MagneticButton
                href="/skills"
                variant="secondary"
                icon="arrowRight"
              >
                The technical arsenal
              </MagneticButton>
            </div>
          </div>

          <ol className="mt-1">
            {journey.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.04}>
                <TimelineEntry entry={entry} />
              </Reveal>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="next" label="What comes next">
        <Reveal>
          <GlassCard
            material="metal"
            className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8"
          >
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-lg font-semibold text-fg">
                The record is short on purpose
              </h2>
              <p className="text-[0.86rem] leading-relaxed text-muted">
                There is no employment history here because none has been
                undertaken yet. What exists is what the timeline shows: a
                diploma, an engineering degree in progress and two completed
                learning programmes.
              </p>
            </div>
            <MagneticButton
              href="/projects"
              size="lg"
              icon="arrowRight"
              iconPosition="left"
            >
              See what it produced
            </MagneticButton>
          </GlassCard>
        </Reveal>
      </Section>
    </>
  );
}
