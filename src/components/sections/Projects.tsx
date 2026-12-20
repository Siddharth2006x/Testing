"use client";

import { useMemo, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TiltCard } from "@/components/ui/TiltCard";
import {
  projectCategories,
  projects,
  type Project,
  type ProjectCategory,
  type ProjectStatus,
} from "@/data/projects";
import { cn } from "@/lib/utils";

const statusStyles: Record<ProjectStatus, string> = {
  "Live Project": "border-mint/40 bg-mint/10 text-mint",
  "In Development": "border-electric/40 bg-electric/12 text-electric-soft",
  "Concept / Development": "border-[#7c8cff]/40 bg-[#7c8cff]/12 text-[#b3bcff]",
};

/** Accent used by the generated placeholder so each category reads differently. */
const categoryGlow: Record<ProjectCategory, string> = {
  "ai-ml": "rgba(47,123,255,0.30)",
  software: "rgba(79,240,208,0.22)",
  web: "rgba(56,225,255,0.28)",
  automation: "rgba(124,140,255,0.28)",
};

function ConceptVisual({ project }: { project: Project }) {
  const [failed, setFailed] = useState(false);

  // `preview` is only set once real concept artwork has been added to /public.
  // Until then the generated placeholder is used — it never 404s.
  const showImage = Boolean(project.preview) && !failed;

  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/8 bg-[linear-gradient(135deg,#0a1730_0%,#04070f_100%)]">
      {showImage ? (
        // The artwork is illustrative only — never presented as a screenshot of
        // the finished product.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={project.preview}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.04]"
        />
      ) : (
        <div aria-hidden className="absolute inset-0">
          <div className="grain absolute inset-0 opacity-40" />
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(70% 70% at 50% 30%, ${categoryGlow[project.category]}, transparent 70%)`,
            }}
          />
          <div className="absolute inset-0 grid place-items-center">
            <span className="font-display text-2xl font-semibold tracking-[0.2em] text-white/25">
              {project.index}
            </span>
          </div>
        </div>
      )}

      <span className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-void/90 to-transparent" />
      <span className="glass absolute bottom-3 left-3 rounded-full px-3 py-1 font-mono text-[0.6rem] tracking-[0.2em] text-muted uppercase">
        {project.previewCaption}
      </span>
      <span
        className={cn(
          "absolute top-3 right-3 rounded-full border px-3 py-1 text-[0.68rem] font-medium",
          statusStyles[project.status],
        )}
      >
        {project.status}
      </span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const panelId = `project-details-${project.id}`;

  return (
    <TiltCard className="h-full" intensity={5}>
      <article className="glass glass-hover group flex h-full flex-col gap-5 rounded-[1.75rem] p-5">
        <ConceptVisual project={project} />

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[0.7rem] tracking-[0.24em] text-cyan/80">
              {project.index}
            </span>
            <span
              aria-hidden
              className="h-px flex-1 bg-linear-to-r from-cyan/30 to-transparent"
            />
          </div>

          <h3 className="font-display text-lg leading-snug font-semibold text-white">
            {project.title}
          </h3>

          <p className="font-mono text-[0.68rem] tracking-wide text-muted/80 uppercase">
            {project.categoryLabel}
          </p>

          <p className="text-[0.86rem] leading-relaxed text-muted">
            {project.summary}
          </p>

          <ul className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 font-mono text-[0.68rem] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {/* Expandable detail */}
        <div className="mt-auto flex flex-col gap-3">
          <p className="flex items-start gap-2 text-[0.74rem] leading-relaxed text-muted/80">
            <Icon name="info" className="mt-0.5 size-3.5 shrink-0 text-cyan/70" />
            {project.statusNote}
          </p>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={panelId}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[0.76rem] text-white/85 transition-colors duration-300 hover:border-cyan/45 hover:text-white"
          >
            {open ? "Hide details" : "View details"}
            <Icon
              name="chevronDown"
              className={cn(
                "size-3.5 transition-transform duration-300",
                open && "rotate-180",
              )}
            />
          </button>

          <div
            id={panelId}
            hidden={!open}
            className="space-y-3 rounded-2xl border border-white/8 bg-white/[0.02] p-4"
          >
            <p className="text-[0.83rem] leading-relaxed text-muted">
              {project.description}
            </p>
            <ul className="space-y-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-[0.8rem] leading-relaxed text-muted"
                >
                  <Icon
                    name="circleDot"
                    className="mt-0.5 size-3.5 shrink-0 text-cyan/70"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          {project.repo || project.live ? (
            <div className="flex flex-wrap gap-2.5 border-t border-white/8 pt-3">
              {project.repo ? (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-[0.76rem] text-muted transition-colors duration-300 hover:border-cyan/45 hover:text-white"
                >
                  <Icon name="git" className="size-3.5" />
                  Repository
                </a>
              ) : null}
              {project.live ? (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-mint/35 bg-mint/10 px-3.5 py-2 text-[0.76rem] text-mint transition-colors duration-300 hover:border-mint/60 hover:text-white"
                >
                  <Icon name="external" className="size-3.5" />
                  Visit site
                </a>
              ) : null}
            </div>
          ) : (
            <p className="border-t border-white/8 pt-3 text-[0.72rem] text-muted/70">
              No public repository yet — this project is still being developed.
            </p>
          )}
        </div>
      </article>
    </TiltCard>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<string>("all");

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <Section id="projects" labelledBy="projects-heading">
      <SectionHeading
        id="projects-heading"
        eyebrow="Projects"
        title="Things I am designing,"
        highlight="building and shipping"
        description="Every entry below states its real stage. Live work links out; unfinished work says so. Concept visuals are illustrations, not product screenshots."
        icon="rocket"
      />

      {/* Filters */}
      <Reveal className="mt-10">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="glass flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5 sm:rounded-full"
        >
          <span className="hidden items-center gap-2 px-2.5 text-muted/70 sm:flex">
            <Icon name="filter" className="size-3.5" />
          </span>
          {projectCategories.map((category) => {
            const isActive = filter === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setFilter(category.id)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full px-3.5 py-2 text-[0.78rem] font-medium transition-all duration-300",
                  isActive
                    ? "border border-cyan/35 bg-cyan/12 text-white"
                    : "border border-transparent text-muted hover:bg-white/[0.04] hover:text-white",
                )}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Grid */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {visible.map((project, index) => (
          <Reveal key={project.id} delay={index * 0.06} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">
          No projects in this category yet.
        </p>
      ) : null}

      <Reveal className="mt-8">
        <p className="text-center text-[0.8rem] text-muted/75">
          Want more context on any of these?{" "}
          <a
            href="#contact"
            className="text-cyan underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Get in touch
          </a>
          .
        </p>
      </Reveal>
    </Section>
  );
}
