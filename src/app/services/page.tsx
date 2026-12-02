import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  ClipboardCheck,
  Compass,
  Hammer,
  Layers,
  Leaf,
  Map,
  MessageCircle,
  Ruler,
  Sofa,
  Wallet,
} from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { createPageMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/asset-path";
import { ALL_SERVICES, STUDIO_INFO } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Services",
  description:
    "Architecture, interiors, construction, and renovation services by SkyOzark.",
  path: "/services",
});

const SERVICE_ICONS = {
  compass: Compass,
  sofa: Sofa,
  building: Building2,
  hammer: Hammer,
  ruler: Ruler,
  wallet: Wallet,
  layers: Layers,
  clipboard: ClipboardCheck,
  message: MessageCircle,
  leaf: Leaf,
  map: Map,
} as const;

export default function ServicesPage() {
  return (
    <StudioPageFrame
      eyebrow="What We Do"
      title={
        <>
          A complete design{" "}
          <span className="italic text-bronze">journey.</span>
        </>
      }
      description={`From the first architectural idea to the details that make a space feel like home, our services bring each stage together in one considered practice based in ${STUDIO_INFO.shortLocation}.`}
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ALL_SERVICES.map((service, index) => {
          const Icon = SERVICE_ICONS[service.icon];

          return (
            <Link
              key={service.id}
              href={service.href}
              className="group"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <article className="ios-glass ios-card-hover relative flex min-h-[360px] flex-col justify-end overflow-hidden rounded-[28px] p-5 sm:min-h-[420px]">
                <Image
                  src={assetPath(service.image)}
                  alt={`${service.title} by SkyOzark`}
                  fill
                  loading={index === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/35 to-obsidian/10"
                />
                <div className="relative z-10">
                  <span className="ios-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-bronze">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-serif text-2xl font-normal text-ivory">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {service.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-ivory">
                    Discover service
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </article>
            </Link>
          );
        })}
      </div>
    </StudioPageFrame>
  );
}