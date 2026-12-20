"use client";

import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education } from "@/data/education";
import { cn } from "@/lib/utils";

export function Education() {
  return (
    <Section id="education" labelledBy="education-heading">
      <SectionHeading
        id="education-heading"
        eyebrow="Education"
        title="An academic path that shaped my"
        highlight="engineering mindset"
        description="My formal qualifications, listed in reverse order. Academic figures shown here are the ones provided — nothing is estimated or rounded up."
        icon="graduation"
      />

      <ol className="relative mt-14 space-y-6">
        {/* Timeline rail */}
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[1.4rem] hidden w-px bg-linear-to-b from-cyan/60 via-electric/30 to-transparent sm:block"
        />

        {education.map((entry, index) => (
          <Reveal as="li" key={entry.id} delay={index * 0.08} className="relative">
            <div className="flex flex-col gap-5 sm:flex-row sm:gap-7">
              {/* Node */}
              <div className="relative hidden shrink-0 sm:block">
                <span className="relative grid size-[2.85rem] place-items-center rounded-2xl border border-cyan/30 bg-deep">
                  <span className="absolute inset-0 animate-pulse-glow rounded-2xl bg-electric/25 blur-md" />
                  <Icon
                    name={entry.icon}
                    className="relative size-5 text-cyan"
                  />
                </span>
              </div>

              <article className="glass glass-hover flex-1 rounded-3xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan/25 bg-electric/10 sm:hidden">
                      <Icon name={entry.icon} className="size-5 text-cyan" />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.08rem] leading-snug font-semibold text-white">
                        {entry.qualification}
                      </h3>
                      <p className="mt-1 text-[0.86rem] text-electric-soft">
                        {entry.institution}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 text-[0.68rem] font-medium whitespace-nowrap",
                      entry.status === "current"
                        ? "border-mint/40 bg-mint/10 text-mint"
                        : "border-white/12 bg-white/[0.04] text-muted",
                    )}
                  >
                    {entry.status === "current" ? "In Progress" : "Completed"}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-wide text-muted">
                    <Icon name="calendar" className="size-3.5 text-cyan/70" />
                    {entry.period}
                  </span>
                  {entry.location ? (
                    <span className="inline-flex items-center gap-2 font-mono text-[0.72rem] tracking-wide text-muted">
                      <Icon name="mapPin" className="size-3.5 text-cyan/70" />
                      {entry.location}
                    </span>
                  ) : null}
                  {entry.result ? (
                    <span className="inline-flex items-center gap-2 rounded-full border border-cyan/25 bg-cyan/[0.07] px-3 py-1 text-[0.72rem] text-cyan">
                      {entry.result.label}:{" "}
                      <strong className="font-semibold text-white">
                        {entry.result.value}
                      </strong>
                    </span>
                  ) : null}
                </div>

                <p className="mt-4 text-[0.86rem] leading-relaxed text-muted">
                  {entry.detail}
                </p>
              </article>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
