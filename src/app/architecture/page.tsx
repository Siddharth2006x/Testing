import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { SpatialBackdrop } from "@/components/SpatialBackdrop";
import { Reveal } from "@/components/Reveal";
import { createPageMetadata } from "@/lib/seo";
import { STUDIO_INFO } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Architectural Design",
  description: `Site-responsive residential villas, commercial architecture, urban planning, and sustainable design by ${STUDIO_INFO.displayName}.`,
  path: "/architecture",
  image: "/images/arch-villa.jpg",
  imageAlt: "SkyOzark architectural design and massing study",
});

const DISCIPLINES = [
  {
    id: "residential",
    eyebrow: "01 · Residential Architecture",
    title: "Private Villas & Courtyard Homes",
    description:
      "Bespoke residences designed around climate, cross-ventilation, shaded garden thresholds, and natural daylight. We compose board-formed concrete, warm limestone, and timber louvers into calm sanctuaries.",
    image: "/images/arch-villa.jpg",
    alt: "Modernist limestone villa with deep cantilevered eaves",
  },
  {
    id: "commercial",
    eyebrow: "02 · Commercial Architecture",
    title: "Civic, Workplace & Hospitality",
    description:
      "Double-height atriums, clerestory daylighting, and tactile stone facades engineered for clarity of movement, acoustic comfort, and enduring brand presence.",
    image: "/images/arch-commercial.jpg",
    alt: "Contemporary commercial atrium with fluted stone columns",
  },
  {
    id: "urban-planning",
    eyebrow: "03 · Urban & Masterplanning",
    title: "Human-Scale Spatial Frameworks",
    description:
      "Cohesive site masterplans balancing pedestrian circulation, microclimate shading, landscape integration, and phased architectural growth.",
    image: "/images/hero-horizon.jpg",
    alt: "Cantilevered architectural pavilion overlooking reflecting water",
  },
];

export default function ArchitecturePage() {
  return (
    <>
      <SpatialBackdrop src="/images/arch-villa.jpg" />
      <PageHeader
        eyebrow="Architecture Design"
        title="Form, Light & Enduring Structure"
        italicWord="Enduring"
        description="Site-responsive residential, commercial, and sustainable architecture shaped for modern living."
        breadcrumbLabel="Architecture"
      />

      <section className="py-16 text-ivory lg:py-24">
        <div className="mx-auto max-w-7xl space-y-10 px-6 lg:px-10">
          {DISCIPLINES.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <div
                id={item.id}
                className="ios-glass ios-card-hover grid items-center gap-8 overflow-hidden rounded-[32px] p-6 sm:p-8 lg:grid-cols-12 lg:p-10"
              >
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
                      className="ios-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
                    >
                      <span>Discuss a Commission</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}

          {/* Sustainable Design Highlight */}
          <Reveal>
            <div
              id="sustainable-design"
              className="ios-glass-strong flex flex-col justify-between gap-6 rounded-[32px] p-8 lg:flex-row lg:items-center lg:p-12"
            >
              <div className="max-w-2xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-bronze">
                  04 &mdash; Passive Intelligence
                </p>
                <h2 className="mt-2 font-serif text-3xl text-ivory sm:text-4xl">
                  Sustainable <span className="italic text-bronze">Design</span>{" "}
                  From Day One
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-stone sm:text-base">
                  Solar orientation, thermal mass, rainwater harvesting, and
                  regional stone craft are embedded into every schematic study
                  to reduce energy demand naturally.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
              >
                <span>View Built Work</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
