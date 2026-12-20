import type { Metadata } from "next";

import { Scene } from "@/components/three/Scene";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechTile } from "@/components/ui/TechTile";
import { exploringAreas, skillCategories, skillsNote } from "@/data/skills";
import type { SkillCategory } from "@/data/skills";
import { canonicalFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "The technical arsenal — programming languages, web development, artificial intelligence, databases, development tools and embedded hardware.",
  alternates: { canonical: canonicalFor("/skills") },
};

function CapabilityCard({ category }: { category: SkillCategory }) {
  return (
    <GlassCard material="frosted" interactive className="flex flex-col gap-4 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="grid size-9 place-items-center rounded-xl border border-gold/25 bg-gold/10 text-gold-light">
            <Icon name={category.icon} className="size-4" />
          </span>
          <h3 className="font-display text-[0.9rem] leading-tight font-semibold tracking-[0.06em] text-fg uppercase">
            {category.title}
          </h3>
        </div>
        <span className="shrink-0 rounded-full border border-gold/22 bg-gold/8 px-2.5 py-1 font-mono text-[0.56rem] tracking-[0.14em] text-gold-light/85 uppercase">
          {String(category.items.length).padStart(2, "0")} / capabilities
        </span>
      </div>

      <ul
        className={
          category.items.length > 3
            ? "grid grid-cols-3 gap-2.5 sm:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5"
            : "grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4"
        }
      >
        {category.items.map((item) => (
          <li key={`${category.id}-${item.name}`}>
            <TechTile name={item.name} logo={item.logo} className="h-full" />
          </li>
        ))}
      </ul>

      <p className="text-[0.78rem] leading-relaxed text-muted">
        {category.description}
      </p>
    </GlassCard>
  );
}

const leftColumn = skillCategories.slice(0, 3);
const rightColumn = skillCategories.slice(3);

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Skills and technologies"
        title="Technical Arsenal"
        description="Technologies I use to transform ideas into intelligent solutions."
        align="center"
      />

      {/*
        Three columns on large screens: capabilities, the neural sphere, and the
        rest of the capabilities. Below `lg` the sphere leads and the cards
        follow in a single flow.
      */}
      <Section id="arsenal" label="Technical arsenal" className="pt-10 md:pt-14">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.86fr)_minmax(0,1fr)] lg:items-start">
          <div className="order-2 flex flex-col gap-6 lg:order-1">
            {leftColumn.map((category) => (
              <Reveal key={category.id}>
                <CapabilityCard category={category} />
              </Reveal>
            ))}
          </div>

          <div className="order-1 lg:order-2 lg:sticky lg:top-28">
            <Scene
              name="skills"
              className="h-[18rem] w-full sm:h-[22rem] lg:h-[30rem]"
            />
            <p className="mt-1 text-center font-mono text-[0.6rem] tracking-[0.24em] text-muted/70 uppercase">
              Neural intelligence core
            </p>
          </div>

          <div className="order-3 flex flex-col gap-6">
            {rightColumn.map((category) => (
              <Reveal key={category.id} delay={0.05}>
                <CapabilityCard category={category} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-10">
          <p className="glass mx-auto max-w-3xl rounded-3xl px-5 py-4 text-center text-[0.8rem] leading-relaxed text-muted">
            {skillsNote}
          </p>
        </Reveal>
      </Section>

      {/* Areas of exploration */}
      <Section id="exploring" label="Areas of exploration">
        <SectionHeading
          eyebrow="Currently exploring"
          title="Interests, not"
          highlight="claims."
          description="Subjects being studied right now. They are listed as directions of travel rather than as completed skills."
          icon="compass"
          face="serif"
        />

        <Reveal stagger={0.06} className="mt-10 flex flex-wrap gap-3">
          {exploringAreas.map((area) => (
            <span
              key={area.id}
              className="glass glass-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-[0.82rem] text-fg/88"
            >
              <Icon name={area.icon} className="size-4 text-gold" />
              {area.label}
            </span>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <GlassCard
            material="metal"
            className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8"
          >
            <div className="max-w-xl space-y-2">
              <h3 className="font-display text-lg font-semibold text-fg">
                See the arsenal put to work
              </h3>
              <p className="text-[0.86rem] leading-relaxed text-muted">
                Every technology listed above appears in a project on this site,
                with an honest note on how far that project has actually got.
              </p>
            </div>
            <MagneticButton href="/projects" icon="arrowRight" size="lg">
              Browse the projects
            </MagneticButton>
          </GlassCard>
        </Reveal>
      </Section>
    </>
  );
}
