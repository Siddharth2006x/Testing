import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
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

import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { GlassTiltCard } from "@/components/GlassTiltCard";
import { Reveal } from "@/components/Reveal";
import { assetPath } from "@/lib/asset-path";
import {
  ALL_SERVICES,
  REFERENCE_CLIENT_THEMES,
  REFERENCE_DESIGN_PROCESS,
  REFERENCE_PORTFOLIO_OVERVIEW,
  REFERENCE_PRINCIPLES,
  REFERENCE_STUDIO_HIGHLIGHTS,
  REFERENCE_TEAM_ROLES,
  STUDIO_INFO,
} from "@/lib/studio-data";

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

export function HomeLandingSections() {
  return (
    <>
      <section
        id="about"
        className="relative overflow-hidden border-t hairline-border bg-charcoal/45 px-5 py-20 text-ivory sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="ios-glass relative aspect-[16/11] overflow-hidden rounded-[30px] p-2 sm:rounded-[36px]">
                <Image
                  src={assetPath("/images/interior-living.jpg")}
                  alt="A thoughtfully planned contemporary interior"
                  fill
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="rounded-[24px] object-cover sm:rounded-[30px]"
                />
                <div className="absolute inset-2 rounded-[24px] bg-gradient-to-tr from-obsidian/45 via-transparent to-transparent sm:rounded-[30px]" />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                The Practice
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal leading-tight sm:text-5xl">
                Design that supports{" "}
                <span className="italic text-bronze">real life.</span>
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-stone sm:text-base">
                {STUDIO_INFO.description}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
                Good interiors are measured by how well people can live and
                work in them. We bring practical planning, cost awareness, and
                design care together so each space feels useful as well as
                considered.
              </p>
              <div className="ios-glass-strong mt-6 rounded-[22px] p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-bronze"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed text-stone">
                    We think of interiors as the setting for everyday moments:
                    places that should remain comfortable, clear, and useful
                    over time.
                  </p>
                </div>
              </div>
              <Link
                href="/about"
                className="group mt-6 inline-flex items-center gap-2 rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
              >
                About the studio
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REFERENCE_PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 0.045}>
                <article className="ios-glass ios-card-hover h-full rounded-[24px] p-5 sm:p-6">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-bronze">
                    {principle.eyebrow}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-normal">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {principle.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="our-expertise"
        className="relative overflow-hidden bg-obsidian px-5 py-20 text-ivory sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                Our Expertise
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Shaping spaces with{" "}
                <span className="italic text-bronze">intention.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone sm:text-base">
                Architecture and interior design meet practical planning,
                clear budgets, and buildable decisions across every phase.
              </p>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {ALL_SERVICES.map((service, index) => {
              const Icon = SERVICE_ICONS[service.icon];

              return (
                <Reveal key={service.id} delay={(index % 4) * 0.035}>
                  <Link href={service.href} className="group block h-full">
                    <GlassTiltCard className="ios-glass relative flex min-h-[310px] h-full flex-col justify-end overflow-hidden rounded-[26px] p-5">
                      <Image
                        src={assetPath(service.image)}
                        alt={`${service.title} study`}
                        fill
                        loading="lazy"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/55 to-obsidian/10"
                      />
                      <div className="relative z-10">
                        <span className="ios-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-bronze">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <h3 className="mt-4 font-serif text-xl font-normal">
                          {service.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-stone">
                          {service.description}
                        </p>
                        <span className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory">
                          Explore service
                          <ArrowUpRight
                            className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </GlassTiltCard>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="ios-glass-strong mt-8 flex flex-col gap-5 rounded-[26px] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
                From concept to completion
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-stone">
                Our expertise spans early planning through detailed interior
                execution, guided by practicality, clear decisions, and
                responsible delivery.
              </p>
            </div>
            <Link
              href="/services"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
            >
              View all services
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="source-highlights"
        className="border-y hairline-border bg-charcoal/45 px-5 py-20 text-ivory sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                  Reference Site Highlights
                </p>
                <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                  A studio profile,{" "}
                  <span className="italic text-bronze">as published.</span>
                </h2>
              </div>
              <a
                href="https://zaraarchitects.com"
                target="_blank"
                rel="noreferrer"
                className="text-xs text-stone underline decoration-white/25 underline-offset-4 transition-colors hover:text-ivory"
              >
                Source: Zara Architects
              </a>
            </div>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone">
              These figures are claims shown on the supplied Zara Architects
              website. They are attributed to that source and are not SkyOzark
              performance claims.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {REFERENCE_STUDIO_HIGHLIGHTS.map((item, index) => (
              <Reveal key={item.label} delay={index * 0.035}>
                <div className="ios-glass ios-card-hover rounded-[22px] p-5">
                  <p className="font-serif text-3xl text-bronze">{item.value}</p>
                  <p className="mt-2 text-xs font-medium text-ivory">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FeaturedProjectsSection />

      <section
        id="reference-projects"
        className="bg-charcoal/40 px-5 py-20 text-ivory sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                Reference Portfolio
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                Places and studies{" "}
                <span className="italic text-bronze">listed by the source.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                This index summarizes the project names, locations, and gallery
                counts shown on the reference site. It is separate from the
                SkyOzark studies above.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {REFERENCE_PORTFOLIO_OVERVIEW.projects.map((project, index) => (
              <Reveal key={project.title} delay={(index % 3) * 0.04}>
                <article className="ios-glass ios-card-hover rounded-[22px] p-5">
                  <p className="font-serif text-xl">{project.title}</p>
                  <p className="mt-2 text-xs text-stone">
                    {project.location} · {project.imageViews} gallery views
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[10px] text-stone/80">
            Source:{" "}
            <a
              href="https://zaraarchitects.com/projects"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/20 underline-offset-4 hover:text-ivory"
            >
              Zara Architects project listing
            </a>
            .
          </p>
        </div>
      </section>

      <section
        id="client-experiences"
        className="border-y hairline-border bg-obsidian px-5 py-20 text-ivory sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
              Client Experiences
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
              What the feedback{" "}
              <span className="italic text-bronze">emphasizes.</span>
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-stone">
              The following themes are a paraphrased overview of the client
              reviews published on the reference site. They are not presented
              as SkyOzark testimonials.
            </p>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {REFERENCE_CLIENT_THEMES.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="ios-glass ios-card-hover h-full rounded-[26px] p-6 sm:p-7">
                  <p className="font-serif text-3xl text-bronze">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 font-serif text-2xl font-normal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-[10px] text-stone/80">
            Source:{" "}
            <a
              href="https://zaraarchitects.com"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-white/20 underline-offset-4 hover:text-ivory"
            >
              Zara Architects public website
            </a>
            . Original review wording and names are not reproduced here.
          </p>
        </div>
      </section>

      <section
        id="team-overview"
        className="bg-charcoal/35 px-5 py-20 text-ivory sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                  Team & Collaboration
                </p>
                <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                  Every perspective{" "}
                  <span className="italic text-bronze">has a part to play.</span>
                </h2>
              </div>
              <Link
                href="/team"
                className="ios-pill inline-flex items-center gap-2 self-start rounded-full px-5 py-3 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze sm:self-auto"
              >
                View team roles
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REFERENCE_TEAM_ROLES.map((role, index) => (
              <Reveal key={role.number} delay={index * 0.045}>
                <article className="ios-glass ios-card-hover h-full rounded-[22px] p-5">
                  <p className="font-serif text-2xl text-bronze">
                    {role.number}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-normal">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {role.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 text-[10px] text-stone/80">
            Role summaries reflect the supplied reference team page; no
            individual names are presented as SkyOzark staff.
          </p>
        </div>
      </section>

      <section
        id="design-process"
        className="bg-charcoal/40 px-5 py-20 text-ivory sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <div className="max-w-3xl">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
                Our Methodology
              </p>
              <h2 className="mt-3 font-serif text-4xl font-normal sm:text-5xl">
                A thoughtful path{" "}
                <span className="italic text-bronze">through each project.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-stone">
                These design checkpoints adapt to each project while keeping
                the people, place, budget, and built outcome in view.
              </p>
            </div>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {REFERENCE_DESIGN_PROCESS.map((stage, index) => (
              <Reveal key={stage.number} delay={(index % 4) * 0.04}>
                <article className="ios-glass ios-card-hover h-full rounded-[22px] p-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-bronze">
                    Step {stage.number}
                  </p>
                  <h3 className="mt-3 font-serif text-xl font-normal">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone">
                    {stage.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/process"
              className="ios-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
            >
              View full process
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/team"
              className="ios-pill inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
            >
              Meet the studio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section
        id="collaborate"
        className="relative overflow-hidden bg-obsidian px-5 py-20 text-ivory sm:px-8 lg:py-28"
      >
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-bronze/10 blur-[140px]" />
        <div className="ios-glass-strong relative mx-auto max-w-5xl rounded-[32px] px-6 py-12 text-center sm:px-12 sm:py-16">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-bronze">
            Let&apos;s Collaborate
          </p>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-tight sm:text-6xl">
            Ready to begin{" "}
            <span className="italic text-bronze">your project?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-stone sm:text-base">
            Share your goals with the SkyOzark studio and start a conversation
            about the space you want to create.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory"
            >
              Book a consultation
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/projects"
              className="ios-pill inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-xs font-medium text-ivory transition-colors hover:border-bronze/50 hover:text-bronze"
            >
              View our work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-7 text-[10px] leading-relaxed tracking-wide text-stone">
            Practical design · Budget clarity · Hands-on coordination ·
            Client-first collaboration
          </p>
        </div>
      </section>
    </>
  );
}
