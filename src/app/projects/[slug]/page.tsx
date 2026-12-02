import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { LiquidAtmosphere } from "@/components/LiquidAtmosphere";
import { assetPath } from "@/lib/asset-path";
import { createPageMetadata } from "@/lib/seo";
import { STUDIO_PROJECTS } from "@/lib/studio-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return STUDIO_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = STUDIO_PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    return createPageMetadata({
      title: "Project",
      description: "SkyOzark architecture and interior design studies.",
      path: `/projects/${slug}`,
    });
  }

  return createPageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}`,
    image: project.image,
    imageAlt: project.alt,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = STUDIO_PROJECTS.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <div className="studio-page-surface relative isolate min-h-screen overflow-hidden bg-obsidian px-5 pb-20 pt-28 text-ivory sm:px-8 sm:pt-36">
      <LiquidAtmosphere />
      <article className="relative z-10 mx-auto max-w-7xl">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 text-xs text-stone transition-colors hover:text-ivory"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          All projects
        </Link>
        <div className="mt-7 grid items-center gap-9 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div className="ios-glass relative aspect-[4/3] overflow-hidden rounded-[30px] p-2 sm:rounded-[36px]">
            <Image
              src={assetPath(project.image)}
              alt={project.alt}
              fill
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="rounded-[24px] object-cover sm:rounded-[30px]"
            />
            <div className="absolute inset-2 rounded-[24px] bg-gradient-to-t from-obsidian/35 to-transparent sm:rounded-[30px]" />
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
              {project.category}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-normal leading-tight sm:text-5xl">
              {project.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone">
              {project.description}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-ash">
              This concept study reflects SkyOzark&apos;s approach to thoughtful
              architecture and interiors. Each project is shaped around its
              context, practical needs, and the people who will experience it.
            </p>
            <Link
              href="/contact"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-bronze px-6 py-3.5 text-xs font-semibold tracking-wide text-obsidian transition-all duration-300 hover:bg-ivory"
            >
              Start a conversation
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
