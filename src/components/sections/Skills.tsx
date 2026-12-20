"use client";

import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skillCategories, type SkillCategory } from "@/data/skills";

const accentStyles: Record<
  SkillCategory["accent"],
  { icon: string; chip: string; orb: string }
> = {
  electric: {
    icon: "border-electric/30 bg-electric/12 text-electric-soft",
    chip: "border-electric/20 bg-electric/[0.07] hover:border-electric/50 hover:text-white",
    orb: "bg-electric/40",
  },
  cyan: {
    icon: "border-cyan/30 bg-cyan/12 text-cyan",
    chip: "border-cyan/20 bg-cyan/[0.07] hover:border-cyan/50 hover:text-white",
    orb: "bg-cyan/40",
  },
  mint: {
    icon: "border-mint/30 bg-mint/12 text-mint",
    chip: "border-mint/20 bg-mint/[0.07] hover:border-mint/50 hover:text-white",
    orb: "bg-mint/40",
  },
  violet: {
    icon: "border-[#7c8cff]/30 bg-[#7c8cff]/12 text-[#b3bcff]",
    chip: "border-[#7c8cff]/20 bg-[#7c8cff]/[0.07] hover:border-[#7c8cff]/50 hover:text-white",
    orb: "bg-[#7c8cff]/40",
  },
};

const marqueeItems = Array.from(
  new Set(skillCategories.flatMap((category) => category.items)),
);

export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-heading">
      <SectionHeading
        id="skills-heading"
        eyebrow="Technical Skills"
        title="Tools and technologies I"
        highlight="work with"
        description="A structured view of the languages, frameworks and systems I study and build with. Categories are grouped by discipline rather than ranked by proficiency."
        icon="code"
      />

      {/* Full-width skill strip */}
      <Reveal className="mt-12">
        <div className="glass relative overflow-hidden rounded-3xl py-5">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-abyss to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-abyss to-transparent"
          />
          <div className="animate-marquee flex w-max items-center gap-3">
            {[...marqueeItems, ...marqueeItems].map((item, index) => (
              <span
                key={`${item}-${index}`}
                className="flex items-center gap-2.5 rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 font-mono text-[0.72rem] tracking-wide whitespace-nowrap text-muted"
              >
                <span className="size-1.5 rounded-full bg-cyan/70" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Category cards */}
      <ul className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {skillCategories.map((category, index) => {
          const accent = accentStyles[category.accent];
          return (
            <Reveal
              as="li"
              key={category.id}
              delay={index * 0.05}
              className="h-full"
            >
              <article className="glass glass-hover group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl p-6">
                <span
                  aria-hidden
                  className={`pointer-events-none absolute -top-16 -right-10 size-40 rounded-full opacity-40 blur-3xl transition-opacity duration-500 group-hover:opacity-80 ${accent.orb}`}
                />

                <header className="relative flex items-start gap-3.5">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-2xl border ${accent.icon}`}
                  >
                    <Icon name={category.icon} className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.05rem] leading-tight font-semibold text-white">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-[0.8rem] leading-relaxed text-muted">
                      {category.description}
                    </p>
                  </div>
                </header>

                <ul className="relative mt-auto flex flex-wrap gap-2 pt-1">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className={`rounded-full border px-3 py-1.5 text-[0.76rem] text-muted transition-colors duration-300 ${accent.chip}`}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}

        {/* Transparent note instead of invented proficiency data */}
        <Reveal as="li" delay={0.1} className="h-full">
          <div className="glass-strong flex h-full flex-col justify-center gap-3 rounded-3xl p-6">
            <span className="grid size-11 place-items-center rounded-2xl border border-cyan/25 bg-cyan/10">
              <Icon name="info" className="size-5 text-cyan" />
            </span>
            <h3 className="font-display text-[1.05rem] font-semibold text-white">
              No proficiency ratings
            </h3>
            <p className="text-[0.83rem] leading-relaxed text-muted">
              Skill percentages and star ratings are intentionally omitted —
              they would be arbitrary. Categories reflect areas of study and
              practical use, not measured levels.
            </p>
          </div>
        </Reveal>
      </ul>
    </Section>
  );
}
