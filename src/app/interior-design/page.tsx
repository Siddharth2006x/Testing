import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SpatialBackdrop } from "@/components/SpatialBackdrop";
import { Reveal } from "@/components/Reveal";
import { createPageMetadata } from "@/lib/seo";
import { STUDIO_INFO } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Interior Design",
  description: `Calm, tactile luxury interiors composed with natural stone, fluted timber, and layered lighting by ${STUDIO_INFO.displayName}.`,
  path: "/interior-design",
  image: "/images/interior-living.jpg",
  imageAlt: "SkyOzark luxury interior design study",
});

const INTERIOR_PILLARS = [
  {
    eyebrow: "01 · Spatial Composition",
    title: "Warm Minimalism & Travertine",
    description:
      "Balanced proportions, limewash plasters, honed travertine hearths, and seamless indoor-outdoor thresholds that invite quiet stillness.",
    image: "/images/interior-living.jpg",
    alt: "Warm minimalist living room with travertine fireplace and oak ceiling",
  },
  {
    eyebrow: "02 · Bespoke Joinery",
    title: "Monolith Stone & Fluted Timber",
    description:
      "Custom kitchen islands, architectural millwork, and champagne-bronze hardware crafted to millimeter precision by master artisans.",
    image: "/images/interior-kitchen.jpg",
    alt: "Minimalist kitchen with monolithic stone island and fluted walnut cabinetry",
  },
];

export default function InteriorDesignPage() {
  return (
    <>
      <SpatialBackdrop src="/images/interior-living.jpg" />
      <PageHeader
        eyebrow="Interior Design"
        title="Tactile Interiors Crafted for Calm Living"
        italicWord="Calm"
        description="Natural stone, warm timber, bespoke joinery, and atmospheric lighting composed as one continuous spatial experience."
        breadcrumbLabel="Interiors"
      />

      <section className="py-16 text-ivory lg:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-6 lg:px-10">
          {INTERIOR_PILLARS.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08}>
              <div className="ios-glass ios-card-hover grid items-center gap-8 overflow-hidden rounded-[32px] p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[22px]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div
                  className={`lg:col-span-6 ${
                    idx % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze">
                    {item.eyebrow}
                  </p>
                  <h2 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
                    {item.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-stone">
                    {item.description}
                  </p>
                  <div className="mt-7">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
                    >
                      <span>Plan Your Interior</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
