import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { createPageMetadata } from "@/lib/seo";
import {
  REFERENCE_DESIGN_PROCESS,
  STUDIO_PROCESS,
} from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Process",
  description:
    "Discover the six considered stages behind a SkyOzark architecture or interior project.",
  path: "/process",
});

export default function ProcessPage() {
  return (
    <StudioPageFrame
      eyebrow="A Thoughtful Journey"
      title={
        <>
          From brief{" "}
          <span className="italic text-bronze">to built.</span>
        </>
      }
      description="A clear, collaborative process brings each project from an early conversation to a considered handover."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STUDIO_PROCESS.map((stage, index) => (
          <article
            key={stage.number}
            className="ios-glass ios-card-hover rounded-[26px] p-6 sm:p-7"
            style={{ animationDelay: `${index * 55}ms` }}
          >
            <p className="font-serif text-3xl text-bronze">{stage.number}</p>
            <h2 className="mt-4 font-serif text-2xl font-normal">
              {stage.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone">
              {stage.description}
            </p>
          </article>
        ))}
      </div>
      <section className="mt-14">
        <div className="mb-6 max-w-2xl">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
            Design Framework
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
            A closer look at{" "}
            <span className="italic text-bronze">the work.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-stone sm:text-base">
            These complementary checkpoints keep everyday needs, site
            conditions, budget, materials, and delivery in view throughout the
            design journey.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REFERENCE_DESIGN_PROCESS.map((stage, index) => (
            <article
              key={stage.number}
              className="ios-glass ios-card-hover rounded-[24px] p-5 sm:p-6"
              style={{ animationDelay: `${index * 45}ms` }}
            >
              <p className="text-[9px] font-semibold uppercase tracking-[0.22em] text-bronze">
                Design stage {stage.number}
              </p>
              <h3 className="mt-3 font-serif text-xl font-normal">
                {stage.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </section>
      <div className="ios-glass-strong mt-8 flex flex-col gap-5 rounded-[26px] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
            Ready when you are
          </p>
          <p className="mt-2 font-serif text-2xl">Let&apos;s begin with a conversation.</p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 self-start rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory sm:self-auto"
        >
          Talk to the studio
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </StudioPageFrame>
  );
}
