import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { assetPath } from "@/lib/asset-path";
import { createPageMetadata } from "@/lib/seo";
import {
  REFERENCE_PORTFOLIO_OVERVIEW,
  STUDIO_PROJECTS,
} from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Projects",
  description:
    "Explore architectural and interior concept studies by SkyOzark.",
  path: "/projects",
  image: "/images/arch-villa.jpg",
});

export default function ProjectsPage() {
  return (
    <StudioPageFrame
      eyebrow="Selected Studies"
      title={
        <>
          Made for life,{" "}
          <span className="italic text-bronze">in every detail.</span>
        </>
      }
      description="A selection of ideas exploring form, material, and the considered details that shape our architectural and interior design practice."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {STUDIO_PROJECTS.map((project, index) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="group"
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <article>
              <div className="ios-glass relative aspect-[4/3] overflow-hidden rounded-[28px] p-1.5">
                <Image
                  src={assetPath(project.image)}
                  alt={project.alt}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="rounded-[22px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-1.5 rounded-[22px] bg-gradient-to-t from-obsidian/65 via-transparent to-transparent"
                />
                <span className="ios-pill absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-ivory transition-colors group-hover:bg-bronze group-hover:text-obsidian">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
              <div className="mt-4">
                <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-bronze">
                  {project.category}
                </p>
                <h2 className="mt-2 font-serif text-2xl font-normal text-ivory transition-colors group-hover:text-bronze">
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {project.description}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </div>
      <section className="ios-glass-strong mt-14 rounded-[30px] p-6 sm:p-9">
        <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
          Reference portfolio data
        </p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-3xl font-normal">
              Locations represented
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">
              The supplied public reference lists{" "}
              {REFERENCE_PORTFOLIO_OVERVIEW.studies} case studies and{" "}
              {REFERENCE_PORTFOLIO_OVERVIEW.imageViews} gallery views across
              these locations. This source data is separate from the SkyOzark
              concept studies above.
            </p>
          </div>
          <a
            href="https://zaraarchitects.com/projects"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-stone underline decoration-white/25 underline-offset-4 transition-colors hover:text-ivory"
          >
            View the source portfolio
          </a>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {REFERENCE_PORTFOLIO_OVERVIEW.locations.map((location) => (
            <div
              key={location.name}
              className="ios-glass rounded-[20px] p-4"
            >
              <p className="font-serif text-xl">{location.name}</p>
              <p className="mt-2 text-xs text-stone">
                {location.studies} studies · {location.imageViews} gallery
                views
              </p>
            </div>
          ))}
        </div>
        <div className="mt-8 border-t border-white/10 pt-6">
          <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-bronze">
            Source-listed case studies
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {REFERENCE_PORTFOLIO_OVERVIEW.projects.map((project) => (
              <div
                key={project.title}
                className="rounded-[18px] border border-white/10 bg-white/[0.025] px-4 py-3"
              >
                <p className="font-serif text-lg text-ivory">
                  {project.title}
                </p>
                <p className="mt-1 text-[11px] text-stone">
                  {project.location} · {project.imageViews} gallery views
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </StudioPageFrame>
  );
}