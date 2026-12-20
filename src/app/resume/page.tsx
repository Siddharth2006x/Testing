import type { Metadata } from "next";

import { PrintButton } from "@/components/resume/PrintButton";
import { SocialRail } from "@/components/layout/SocialRail";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievementKindLabels, achievements } from "@/data/achievements";
import { education } from "@/data/education";
import { projectPath } from "@/data/nav";
import { profile } from "@/data/profile";
import { documentedProjects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { canonicalFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Professional profile of Siddharth P — education, technical skills, projects and completed learning programmes, in a single printable page.",
  alternates: { canonical: canonicalFor("/resume") },
};

const chipClass =
  "rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[0.72rem] text-fg/80";

const metaLabel =
  "font-mono text-[0.6rem] tracking-[0.22em] text-gold-light/85 uppercase";

export default function ResumePage() {
  return (
    <>
      <PageHeader
        eyebrow="Resume"
        title="Professional Profile."
        description="The same verified information published across this site, gathered into one page: education, technical skills, projects and completed learning."
        actions={
          <>
            <PrintButton />
            <MagneticButton
              href="/contact"
              variant="secondary"
              size="lg"
              icon="send"
              iconPosition="left"
            >
              Get in touch
            </MagneticButton>
          </>
        }
      />

      {/* Identity and summary */}
      <Section id="summary" label="Profile summary" className="pt-6 md:pt-10">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal>
            <GlassCard material="crystal" className="flex h-full flex-col gap-5 p-6 sm:p-7">
              <div className="flex items-center gap-3.5">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl border border-gold/45 bg-[linear-gradient(150deg,rgba(255,240,205,0.22)_0%,rgba(217,169,40,0.16)_45%,rgba(8,8,8,0.6)_100%)]">
                  <span className="font-serif text-2xl leading-none font-semibold text-gold-light">
                    S
                  </span>
                </span>
                <div>
                  <p className="font-display text-xl font-semibold text-fg">
                    {profile.fullName}
                  </p>
                  <p className="font-mono text-[0.62rem] tracking-[0.18em] text-gold-light/85 uppercase">
                    {profile.identity}
                  </p>
                </div>
              </div>

              <dl className="flex flex-col gap-3 border-t border-gold/15 pt-5 text-[0.84rem]">
                <div className="flex items-start gap-2.5">
                  <Icon name="mapPin" className="mt-0.5 size-4 shrink-0 text-gold/80" />
                  <div>
                    <dt className={metaLabel}>Location</dt>
                    <dd className="text-fg/90">{profile.location}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Icon name="mail" className="mt-0.5 size-4 shrink-0 text-gold/80" />
                  <div>
                    <dt className={metaLabel}>Email</dt>
                    <dd>
                      <a
                        href={`mailto:${profile.email}`}
                        className="text-fg/90 transition-colors duration-300 hover:text-gold-light"
                      >
                        {profile.email}
                      </a>
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Icon name="circleDot" className="mt-0.5 size-4 shrink-0 text-gold/80" />
                  <div>
                    <dt className={metaLabel}>Availability</dt>
                    <dd className="text-fg/90">{profile.availability}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-auto pt-1">
                <SocialRail orientation="horizontal" />
              </div>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.06} className="flex flex-col gap-5">
            <GlassCard material="frosted" className="flex flex-col gap-4 p-6 sm:p-7">
              <h2 className={metaLabel}>Professional summary</h2>
              <p className="text-[0.92rem] leading-relaxed text-fg/90">
                {profile.about.intro}
              </p>
              <p className="text-[0.88rem] leading-relaxed text-muted">
                {profile.careerObjective}
              </p>
            </GlassCard>

            <GlassCard material="smoked" className="flex items-start gap-3 p-5">
              <Icon name="info" className="mt-0.5 size-4 shrink-0 text-gold/80" />
              <p className="text-[0.78rem] leading-relaxed text-muted">
                No PDF file has been uploaded to this site, so the button above
                does not pretend to download one. It opens the browser&apos;s own
                print dialog, where this page can be saved as a PDF — the same
                document, produced honestly.
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </Section>

      {/* Education */}
      <Section id="education" label="Education">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          highlight="record."
          icon="graduation"
          face="serif"
        />

        <ol className="mt-8 flex flex-col gap-4">
          {education.map((entry, index) => (
            <li key={entry.id}>
              <Reveal delay={index * 0.05}>
                <GlassCard
                  material={index === 0 ? "frosted" : "smoked"}
                  className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 p-5 sm:p-6"
                >
                  <div className="min-w-0 max-w-2xl space-y-1.5">
                    <h3 className="font-display text-[1rem] leading-snug font-semibold text-fg">
                      {entry.qualification}
                    </h3>
                    <p className="text-[0.85rem] text-fg/80">
                      {entry.institution}
                      {entry.location ? ` · ${entry.location}` : ""}
                    </p>
                    <p className="text-[0.8rem] leading-relaxed text-muted">
                      {entry.detail}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-2 sm:items-end sm:text-right">
                    <span className="font-mono text-[0.68rem] tracking-[0.16em] text-gold-light">
                      {entry.period}
                    </span>
                    {entry.result ? (
                      <span className="rounded-xl border border-gold/20 bg-gold/6 px-3 py-1.5 font-mono text-[0.58rem] tracking-[0.14em] text-gold-light/90 uppercase">
                        {entry.result.label}
                        <span className="ml-2 text-[0.72rem] tracking-normal text-fg normal-case">
                          {entry.result.value}
                        </span>
                      </span>
                    ) : null}
                  </div>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Technical skills */}
      <Section id="skills" label="Technical skills">
        <SectionHeading
          eyebrow="Technical skills"
          title="Tools of the"
          highlight="craft."
          icon="code"
          face="serif"
          description="No proficiency scores are published on this site because none have been formally assessed."
        />

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => (
            <Reveal key={category.id} delay={index * 0.04}>
              <GlassCard
                material={index % 2 === 0 ? "smoked" : "frosted"}
                className="flex h-full flex-col gap-3 p-5"
              >
                <h3 className="font-display text-[0.86rem] font-semibold tracking-[0.06em] text-fg uppercase">
                  {category.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {category.items.map((item) => (
                    <li key={item.name} className={chipClass}>
                      {item.name}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" label="Projects">
        <SectionHeading
          eyebrow="Projects"
          title="Selected"
          highlight="works."
          icon="boxes"
          face="serif"
          description="Each entry carries the status it genuinely has. The two project entries without verified detail are listed on the projects page as documentation pending rather than summarised here."
        />

        <ol className="mt-8 flex flex-col gap-4">
          {documentedProjects.map((project, index) => (
            <li key={project.id}>
              <Reveal delay={index * 0.05}>
                <GlassCard material="smoked" className="flex flex-col gap-3 p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="font-display text-[1rem] font-semibold text-fg">
                      {project.title}
                    </h3>
                    <span className="font-mono text-[0.6rem] tracking-[0.16em] text-gold-light/85 uppercase">
                      {project.categoryLabel}
                    </span>
                  </div>

                  <p className="text-[0.85rem] leading-relaxed text-muted">
                    {project.summary}
                  </p>

                  <ul className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <li key={tech} className={chipClass}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <p className="text-[0.74rem] text-muted/80">
                    Status: {project.status}
                  </p>

                  <MagneticButton
                    href={projectPath(project.id)}
                    variant="tertiary"
                    icon="arrowRight"
                    className="self-start"
                  >
                    Read the full case study
                  </MagneticButton>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      {/* Certifications and learning */}
      <Section id="certifications" label="Certifications and learning">
        <SectionHeading
          eyebrow="Certifications and learning"
          title="Completed"
          highlight="programmes."
          icon="award"
          face="serif"
        />

        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {achievements.map((achievement, index) => (
            <li key={achievement.id}>
              <Reveal delay={index * 0.05}>
                <GlassCard
                  material="frosted"
                  className="flex h-full flex-col gap-2.5 p-5"
                >
                  <span className={metaLabel}>
                    {achievementKindLabels[achievement.kind]}
                  </span>
                  <h3 className="font-display text-[0.98rem] leading-snug font-semibold text-fg">
                    {achievement.title}
                  </h3>
                  <p className="text-[0.78rem] text-fg/80">
                    {[achievement.issuer, achievement.period]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                  <p className="text-[0.82rem] leading-relaxed text-muted">
                    {achievement.description}
                  </p>
                </GlassCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="contact" label="Contact">
        <Reveal>
          <GlassCard
            material="metal"
            className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8"
          >
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-lg font-semibold text-fg">
                {profile.brandStatement}
              </h2>
              <p className="text-[0.86rem] leading-relaxed text-muted">
                {profile.brandSupport}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <MagneticButton
                href="/contact"
                size="lg"
                icon="send"
                iconPosition="left"
              >
                Start a conversation
              </MagneticButton>
              <MagneticButton
                href={`mailto:${profile.email}`}
                variant="secondary"
                size="lg"
                icon="mail"
                iconPosition="left"
                external
              >
                Email directly
              </MagneticButton>
            </div>
          </GlassCard>
        </Reveal>
      </Section>
    </>
  );
}
