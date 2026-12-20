import type { Metadata } from "next";

import { GlassCard } from "@/components/ui/GlassCard";
import { Icon, type IconName } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  achievementKindLabels,
  achievements,
  achievementsEmptyNote,
} from "@/data/achievements";
import type { Achievement, AchievementKind } from "@/data/achievements";
import { canonicalFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Certifications & Achievements",
  description:
    "Verifiable credentials, certifications and completed learning programmes — listed only where they have actually been earned.",
  alternates: { canonical: canonicalFor("/certifications") },
};

const kindIcons: Record<AchievementKind, IconName> = {
  certification: "award",
  training: "rocket",
  workshop: "wrench",
  internship: "badge",
  event: "sparkles",
};

const chipClass =
  "rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[0.7rem] text-fg/80";

function AchievementCard({ achievement }: { achievement: Achievement }) {
  const meta = [achievement.issuer, achievement.period].filter(Boolean);

  return (
    <GlassCard
      material={achievement.kind === "certification" ? "liquid" : "frosted"}
      interactive
      className="flex h-full flex-col gap-4 p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-2xl border border-gold/28 bg-gold/10 text-gold-light">
          <Icon name={kindIcons[achievement.kind]} className="size-5" />
        </span>
        <span className="shrink-0 rounded-full border border-gold/22 bg-gold/8 px-2.5 py-1 font-mono text-[0.55rem] tracking-[0.16em] text-gold-light/85 uppercase">
          {achievementKindLabels[achievement.kind]}
        </span>
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-[1.05rem] leading-snug font-semibold text-fg">
          {achievement.title}
        </h2>
        {meta.length > 0 ? (
          <p className="font-mono text-[0.64rem] tracking-[0.14em] text-gold-light/80 uppercase">
            {meta.join(" · ")}
          </p>
        ) : null}
      </div>

      <p className="text-[0.85rem] leading-relaxed text-muted">
        {achievement.description}
      </p>

      <ul className="flex flex-wrap gap-2">
        {achievement.tags.map((tag) => (
          <li key={tag} className={chipClass}>
            {tag}
          </li>
        ))}
      </ul>

      {/* A credential link is only rendered when one genuinely exists. */}
      <div className="mt-auto border-t border-gold/12 pt-4">
        {achievement.credentialUrl ? (
          <MagneticButton
            href={achievement.credentialUrl}
            external
            variant="tertiary"
            icon="external"
          >
            View the credential
          </MagneticButton>
        ) : (
          <p className="flex items-start gap-2 text-[0.74rem] leading-relaxed text-muted/85">
            <Icon name="info" className="mt-0.5 size-3.5 shrink-0 text-gold/70" />
            No public credential link has been supplied for this entry, so none
            is shown here.
          </p>
        )}
      </div>
    </GlassCard>
  );
}

export default function CertificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Achievements and recognition"
        title="Achievements & Recognition."
        description="Only credentials that have actually been completed are listed. Where no public certificate link exists, the entry says so rather than offering a button that leads nowhere."
      />

      <Section
        id="credentials"
        label="Credentials"
        className="pt-4 md:pt-8"
      >
        <div className="grid gap-5 sm:grid-cols-2">
          {achievements.map((achievement, index) => (
            <Reveal key={achievement.id} delay={index * 0.06}>
              <AchievementCard achievement={achievement} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="next" label="What this list will become">
        <SectionHeading
          eyebrow="Where this list goes next"
          title="Room to grow, nothing"
          highlight="faked."
          description={achievementsEmptyNote}
          icon="sprout"
          face="serif"
        />

        <Reveal delay={0.1} className="mt-10">
          <GlassCard
            material="metal"
            className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8"
          >
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-lg font-semibold text-fg">
                The learning is ongoing
              </h2>
              <p className="text-[0.86rem] leading-relaxed text-muted">
                Every credential above sits alongside a project that used it.
                The timeline behind them is on the journey page.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton href="/experience" icon="graduation" iconPosition="left">
                My journey
              </MagneticButton>
              <MagneticButton
                href="/projects"
                variant="secondary"
                icon="arrowRight"
              >
                Selected works
              </MagneticButton>
            </div>
          </GlassCard>
        </Reveal>
      </Section>
    </>
  );
}
