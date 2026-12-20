import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { Scene } from "@/components/three/Scene";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { projectPath } from "@/data/nav";
import { getAdjacentProjects, getProject, projects } from "@/data/projects";
import { canonicalFor } from "@/lib/site";

/** Unknown ids are not generated, so they must 404 rather than render at runtime. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProject(id);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: canonicalFor(projectPath(project.id)) },
    openGraph: {
      title: `${project.title} — ${project.categoryLabel}`,
      description: project.summary,
    },
  };
}

/** The section index shown in the rail and used as the anchor targets. */
const sections = [
  { id: "hero", label: "The hero" },
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem statement" },
  { id: "objectives", label: "Objectives" },
  { id: "solution", label: "Solution" },
  { id: "features", label: "Key features" },
  { id: "stack", label: "Tech stack" },
  { id: "architecture", label: "System architecture" },
  { id: "implementation", label: "Implementation" },
  { id: "outcomes", label: "Outcomes" },
] as const;

function CaseBlock({
  index,
  label,
  children,
}: {
  index: number;
  label: string;
  children: ReactNode;
}) {
  const id = sections[index]?.id ?? `block-${index}`;

  return (
    <section
      id={id}
      className="scroll-mt-32 border-t border-gold/12 pt-8 first:border-t-0 first:pt-0"
    >
      <Reveal className="flex flex-col gap-4">
        <h2 className="flex items-baseline gap-3 font-mono text-[0.68rem] tracking-[0.28em] text-muted uppercase">
          <span className="text-gold-light">
            {String(index).padStart(2, "0")}
          </span>
          <span aria-hidden className="h-px w-8 bg-gold/45" />
          {label}
        </h2>
        <div className="flex flex-col gap-4 text-[0.92rem] leading-relaxed text-muted">
          {children}
        </div>
      </Reveal>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <Icon name="circleDot" className="mt-1 size-3.5 shrink-0 text-gold/80" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = getProject(id);

  if (!project) notFound();

  const { previous, next } = getAdjacentProjects(project.id);
  const caseStudy = project.caseStudy;
  const usedSections = caseStudy ? sections : sections.slice(0, 2);

  return (
    <>
      {/* Case-study sub-header, echoing the "Siddharth P. / Case study" bar. */}
      <div className="mx-auto w-full max-w-[86rem] px-4 pt-24 sm:px-6 sm:pt-28">
        <Reveal className="flex flex-wrap items-center justify-between gap-4 rounded-full border border-gold/15 bg-white/[0.02] px-4 py-2.5 backdrop-blur-md">
          <nav aria-label="Breadcrumb" className="min-w-0">
            <ol className="flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
              <li>
                <Link
                  href="/projects"
                  className="transition-colors duration-300 hover:text-gold-light"
                >
                  Projects
                </Link>
              </li>
              <li aria-hidden className="text-gold/50">
                /
              </li>
              <li className="truncate text-fg/85">Case study: {project.title}</li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            {project.live ? (
              <MagneticButton
                href={project.live}
                external
                size="md"
                icon="arrowUpRight"
                className="sheen-sweep"
              >
                Live Demo
              </MagneticButton>
            ) : null}
            {project.repo ? (
              <MagneticButton
                href={project.repo}
                external
                size="md"
                variant="secondary"
                icon="git"
                iconPosition="left"
              >
                GitHub
              </MagneticButton>
            ) : null}
          </div>
        </Reveal>
      </div>

      <PageHeader
        eyebrow={`${project.categoryLabel}`}
        title={project.title}
        description={project.subtitle}
        actions={
          <>
            <span className="rounded-full border border-gold/30 bg-gold/12 px-3.5 py-1.5 text-[0.72rem] tracking-[0.1em] text-gold-light uppercase">
              {project.status}
            </span>
            <MagneticButton
              href="/projects"
              variant="tertiary"
              icon="arrowRight"
            >
              All projects
            </MagneticButton>
          </>
        }
        visual={<Scene name="artifact" className="h-full w-full" />}
      />

      <Section
        id="case-study"
        label={`${project.title} case study`}
        className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14"
      >
        {/* Section index — real anchors, not decoration. */}
        <nav
          aria-label="Case study sections"
          className="hidden lg:block lg:sticky lg:top-28 lg:self-start"
        >
          <ol className="flex flex-col gap-1.5">
            {usedSections.map((section, index) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="flex items-center gap-3 rounded-full px-2 py-1.5 font-mono text-[0.6rem] tracking-[0.16em] text-muted uppercase transition-colors duration-300 hover:text-gold-light"
                >
                  <span className="text-gold/70">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {section.label}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-10">
          <CaseBlock index={0} label="The hero">
            <div className="flex flex-col gap-5">
              <p className="font-serif text-3xl leading-tight font-semibold sm:text-4xl">
                <span className="text-gradient">{project.title}</span>
              </p>
              <p className="font-mono text-[0.66rem] tracking-[0.26em] text-gold-light/85 uppercase">
                {project.categoryLabel} — a case study by Siddharth P.
              </p>
              <GlassCard
                material={project.status === "Documentation Pending" ? "smoked" : "frosted"}
                className="flex flex-col gap-2 p-5"
              >
                <p className="flex items-center gap-2.5 text-[0.85rem] text-fg/85">
                  <Icon name="info" className="size-4 shrink-0 text-gold" />
                  {project.statusNote}
                </p>
              </GlassCard>
            </div>
          </CaseBlock>

          {caseStudy ? (
            <>
              <CaseBlock index={1} label="Overview">
                <p>{caseStudy.overview}</p>
              </CaseBlock>

              <CaseBlock index={2} label="Problem statement">
                <p>{caseStudy.problem}</p>
              </CaseBlock>

              <CaseBlock index={3} label="Objectives">
                <BulletList items={caseStudy.objectives} />
              </CaseBlock>

              <CaseBlock index={4} label="Solution">
                <p>{caseStudy.solution}</p>
              </CaseBlock>

              <CaseBlock index={5} label="Key features">
                <BulletList items={caseStudy.features} />
              </CaseBlock>

              <CaseBlock index={6} label="Tech stack">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="glass-smoked rounded-full px-3.5 py-1.5 font-mono text-[0.7rem] text-fg/88"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </CaseBlock>

              <CaseBlock index={7} label="System architecture">
                <p>{caseStudy.architecture}</p>
              </CaseBlock>

              <CaseBlock index={8} label="Implementation">
                <p>{caseStudy.implementation}</p>
              </CaseBlock>

              <CaseBlock index={9} label="Outcomes">
                <BulletList items={caseStudy.outcomes} />
              </CaseBlock>
            </>
          ) : (
            <CaseBlock index={1} label="Overview">
              <p>{project.pendingNote}</p>
              <p>
                When the verified detail exists, add it to{" "}
                <code className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[0.78rem] text-gold-light">
                  src/data/projects.ts
                </code>{" "}
                and this page will render the full case study automatically.
              </p>
            </CaseBlock>
          )}
        </div>
      </Section>

      {/* Previous / next */}
      <Section id="adjacent" label="More projects">
        <div className="grid gap-4 sm:grid-cols-2">
          {previous ? (
            <Link
              href={projectPath(previous.id)}
              className="group rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <GlassCard
                material="smoked"
                interactive
                className="flex h-full flex-col gap-2 p-5"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.22em] text-muted uppercase">
                  <Icon name="arrowRight" className="size-3.5 rotate-180" />
                  Previous project
                </span>
                <span className="font-display text-[1.05rem] font-semibold text-fg transition-colors duration-300 group-hover:text-gold-light">
                  {previous.title}
                </span>
                <span className="text-[0.8rem] text-muted">
                  {previous.categoryLabel}
                </span>
              </GlassCard>
            </Link>
          ) : (
            <span aria-hidden />
          )}

          {next ? (
            <Link
              href={projectPath(next.id)}
              className="group rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold sm:text-right"
            >
              <GlassCard
                material="smoked"
                interactive
                className="flex h-full flex-col gap-2 p-5 sm:items-end"
              >
                <span className="inline-flex items-center gap-2 font-mono text-[0.62rem] tracking-[0.22em] text-muted uppercase">
                  Next project
                  <Icon name="arrowRight" className="size-3.5" />
                </span>
                <span className="font-display text-[1.05rem] font-semibold text-fg transition-colors duration-300 group-hover:text-gold-light">
                  {next.title}
                </span>
                <span className="text-[0.8rem] text-muted">
                  {next.categoryLabel}
                </span>
              </GlassCard>
            </Link>
          ) : null}
        </div>

        <Reveal delay={0.06} className="mt-8 flex justify-center">
          <MagneticButton href="/contact" icon="send" iconPosition="left" size="lg">
            Discuss a project like this
          </MagneticButton>
        </Reveal>
      </Section>
    </>
  );
}
