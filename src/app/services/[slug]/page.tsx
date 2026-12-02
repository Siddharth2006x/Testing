import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { assetPath } from "@/lib/asset-path";
import { createPageMetadata } from "@/lib/seo";
import { ALL_SERVICES } from "@/lib/studio-data";

export const dynamicParams = false;

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = ALL_SERVICES.find((item) => item.id === slug);

  if (!service) {
    return createPageMetadata({
      title: "Service",
      description: "SkyOzark architecture, interiors, and construction services.",
      path: `/services/${slug}`,
    });
  }

  return createPageMetadata({
    title: service.title,
    description: service.description,
    path: `/services/${slug}`,
    image: service.image,
    imageAlt: `${service.title} by SkyOzark`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = ALL_SERVICES.find((item) => item.id === slug);

  if (!service) notFound();

  return (
    <StudioPageFrame
      eyebrow="SkyOzark Services"
      title={
        <>
          {service.title}{" "}
          <span className="italic text-bronze">with intention.</span>
        </>
      }
      description={service.description}
    >
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
        <div className="ios-glass relative aspect-[4/3] overflow-hidden rounded-[30px] p-2 sm:rounded-[36px]">
          <Image
            src={assetPath(service.image)}
            alt={`${service.title} by SkyOzark`}
            fill
            loading="eager"
            sizes="(max-width: 1024px) 100vw, 65vw"
            className="rounded-[24px] object-cover sm:rounded-[30px]"
          />
          <div className="absolute inset-2 rounded-[24px] bg-gradient-to-t from-obsidian/35 to-transparent sm:rounded-[30px]" />
        </div>
        <div className="ios-glass-strong rounded-[30px] p-6 sm:p-9">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
            A considered approach
          </p>
          <h2 className="mt-4 font-serif text-3xl font-normal">
            From first thoughts to the finer details.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
            We bring your brief, the character of the place, and the practical
            needs of everyday life into the same conversation. Each decision is
            made to feel connected, purposeful, and clear.
          </p>
          <Link
            href="/contact"
            className="group mt-7 inline-flex items-center gap-2 rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
          >
            Discuss this service
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
      <Link
        href="/services"
        className="group mt-8 inline-flex items-center gap-2 text-xs text-stone transition-colors hover:text-ivory"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform group-hover:-translate-x-1"
          aria-hidden="true"
        />
        All services
      </Link>
    </StudioPageFrame>
  );
}