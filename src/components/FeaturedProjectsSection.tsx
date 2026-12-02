import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { assetPath } from "@/lib/asset-path";
import { STUDIO_PROJECTS } from "@/lib/studio-data";

export function FeaturedProjectsSection() {
  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t hairline-border bg-obsidian px-6 py-20 text-ivory lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-bronze">
              Selected studies
            </p>
            <h2 className="font-serif text-4xl font-normal sm:text-5xl">
              Featured <span className="italic text-bronze">Projects</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-stone sm:text-base">
            A glimpse into the forms, materials, and considered details that
            shape our architectural and interior design practice.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STUDIO_PROJECTS.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              aria-label={`View ${project.title}`}
              className="group"
            >
              <div className="ios-glass relative aspect-[4/3] overflow-hidden rounded-[26px]">
                <Image
                  src={assetPath(project.image)}
                  alt={project.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/75 via-transparent to-transparent"
                />
                <span className="ios-pill absolute bottom-4 left-4 rounded-full px-3 py-1.5 text-[10px] font-medium text-ivory">
                  {project.category}
                </span>
                <span className="ios-pill absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-ivory transition-colors group-hover:bg-bronze group-hover:text-obsidian">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl text-ivory transition-colors group-hover:text-bronze">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone">{project.category}</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
