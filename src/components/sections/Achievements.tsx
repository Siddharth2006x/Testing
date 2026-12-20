"use client";

import { Icon, type IconName } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  achievementKindLabels,
  achievements,
  achievementsEmptyNote,
  type AchievementKind,
} from "@/data/achievements";

const kindIcons: Record<AchievementKind, IconName> = {
  certification: "badge",
  training: "lightbulb",
  workshop: "wrench",
  internship: "rocket",
  event: "trophy",
};

export function Achievements() {
  return (
    <Section id="achievements" labelledBy="achievements-heading">
      <SectionHeading
        id="achievements-heading"
        eyebrow="Achievements"
        title="Certifications and learning"
        highlight="milestones"
        description="Verified entries only. Where a credential link has not been supplied, the card says so instead of offering a button that goes nowhere."
        icon="award"
      />

      <ul className="mt-12 grid gap-5 md:grid-cols-2">
        {achievements.map((achievement, index) => (
          <Reveal as="li" key={achievement.id} delay={index * 0.07} className="h-full">
            <article className="glass glass-hover group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl p-6">
              <span
                aria-hidden
                className="pointer-events-none absolute -top-20 -right-12 size-44 rounded-full bg-electric/16 blur-3xl transition-opacity duration-500 group-hover:bg-electric/26"
              />

              <header className="relative flex items-start justify-between gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-cyan/25 bg-linear-to-br from-electric/25 via-electric/10 to-cyan/20">
                  <Icon
                    name={kindIcons[achievement.kind] ?? "award"}
                    className="size-[1.35rem] text-cyan"
                  />
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-[0.64rem] tracking-[0.18em] text-muted uppercase">
                  {achievementKindLabels[achievement.kind]}
                </span>
              </header>

              <div className="relative">
                <h3 className="font-display text-[1.08rem] leading-snug font-semibold text-white">
                  {achievement.title}
                </h3>
                <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[0.72rem] text-muted">
                  {achievement.issuer ? <span>{achievement.issuer}</span> : null}
                  {achievement.period ? (
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name="calendar" className="size-3.5 text-cyan/70" />
                      {achievement.period}
                    </span>
                  ) : null}
                </p>
              </div>

              <p className="relative text-[0.86rem] leading-relaxed text-muted">
                {achievement.description}
              </p>

              <ul className="relative flex flex-wrap gap-2">
                {achievement.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-cyan/18 bg-cyan/[0.06] px-2.5 py-1 font-mono text-[0.68rem] text-cyan/90"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="relative mt-auto border-t border-white/8 pt-3">
                {achievement.credentialUrl ? (
                  <a
                    href={achievement.credentialUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 text-[0.78rem] text-cyan transition-colors duration-300 hover:text-white"
                  >
                    <Icon name="external" className="size-3.5" />
                    View credential
                  </a>
                ) : (
                  <p className="text-[0.74rem] text-muted/70">
                    No public credential link supplied.
                  </p>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </ul>

      <Reveal className="mt-6">
        <div className="glass-strong flex flex-col gap-3 rounded-3xl p-6 sm:flex-row sm:items-center sm:gap-5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-white/12 bg-white/[0.04]">
            <Icon name="info" className="size-5 text-muted" />
          </span>
          <div>
            <h3 className="font-display text-[1rem] font-semibold text-white">
              More to come
            </h3>
            <p className="mt-1 text-[0.83rem] leading-relaxed text-muted">
              {achievementsEmptyNote}
            </p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
