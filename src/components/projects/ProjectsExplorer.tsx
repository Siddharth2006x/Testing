"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { TiltCard } from "@/components/ui/TiltCard";
import { projectCategories, projects } from "@/data/projects";
import type { Project, ProjectCategory } from "@/data/projects";
import { projectPath } from "@/data/nav";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;

const statusStyles: Record<Project["status"], string> = {
  "Live Project": "border-gold/50 bg-gold/14 text-gold-light",
  "In Development": "border-gold/32 bg-gold/8 text-gold-light/85",
  "Concept / Development": "border-white/18 bg-white/[0.05] text-fg/80",
  "Documentation Pending": "border-white/12 bg-white/[0.03] text-muted",
};

function ProjectCard({ project }: { project: Project }) {
  const pending = project.status === "Documentation Pending";

  return (
    <TiltCard className="h-full" intensity={5}>
      <GlassCard
        material={pending ? "smoked" : "frosted"}
        interactive
        className="group flex h-full flex-col gap-4 p-5"
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[0.68rem] tracking-[0.26em] text-gold/85">
            {project.index}
          </span>
          <span
            className={cn(
              "rounded-full border px-2.5 py-1 text-[0.6rem] tracking-[0.12em] uppercase",
              statusStyles[project.status],
            )}
          >
            {project.status}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-mono text-[0.6rem] tracking-[0.2em] text-muted/80 uppercase">
            {project.categoryLabel}
          </span>
          <h2 className="font-display text-xl leading-snug font-semibold text-fg transition-colors duration-300 group-hover:text-gold-light">
            {project.title}
          </h2>
          <p className="text-[0.85rem] leading-relaxed text-muted">
            {project.summary}
          </p>
        </div>

        {project.stack.length ? (
          <ul className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[0.6rem] text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-auto flex items-center gap-3 border-t border-white/8 pt-4">
          <Link
            href={projectPath(project.id)}
            className="inline-flex items-center gap-2 text-[0.8rem] font-medium text-gold-light transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            {pending ? "Read the entry" : "View case study"}
            <Icon name="arrowRight" className="size-3.5" />
          </Link>

          {project.live ? (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer noopener"
              className="ml-auto inline-flex items-center gap-1.5 text-[0.75rem] text-muted transition-colors duration-300 hover:text-gold-light"
            >
              Live
              <Icon name="arrowUpRight" className="size-3.5" />
            </a>
          ) : null}
        </div>
      </GlassCard>
    </TiltCard>
  );
}

/**
 * Category filter and project grid. The filter is genuinely functional — it
 * narrows the list rather than only changing an active style.
 */
export function ProjectsExplorer() {
  const [filter, setFilter] = useState<Filter>("all");

  const visible = useMemo(
    () =>
      filter === "all"
        ? projects
        : projects.filter((project) => project.category === filter),
    [filter],
  );

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="sr-only" id="project-filter-label">
          Filter projects by category
        </span>
        <ul
          aria-labelledby="project-filter-label"
          className="flex flex-wrap gap-2.5"
        >
          {projectCategories.map((category) => {
            const active = filter === category.id;
            const count =
              category.id === "all"
                ? projects.length
                : projects.filter((project) => project.category === category.id)
                    .length;

            return (
              <li key={category.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(category.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[0.8rem] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
                    active
                      ? "border-gold/45 bg-gold/14 text-gold-light shadow-[inset_0_1px_0_rgba(255,246,226,0.25),0_12px_34px_-20px_rgba(217,169,40,0.9)]"
                      : "border-white/10 bg-white/[0.02] text-muted hover:border-gold/28 hover:text-fg",
                  )}
                >
                  {category.label}
                  <span className="font-mono text-[0.6rem] text-muted/70">
                    {String(count).padStart(2, "0")}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <p role="status" aria-live="polite" className="sr-only">
        {visible.length} project{visible.length === 1 ? "" : "s"} shown.
      </p>

      <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
}
