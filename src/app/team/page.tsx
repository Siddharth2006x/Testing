import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { StudioPageFrame } from "@/components/StudioPageFrame";
import { createPageMetadata } from "@/lib/seo";
import { REFERENCE_TEAM_ROLES } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Team",
  description:
    "Explore the connected design, coordination, finance, and site roles behind a considered architecture project.",
  path: "/team",
});

export default function TeamPage() {
  return (
    <StudioPageFrame
      eyebrow="Team & Collaboration"
      title={
        <>
          Different strengths,{" "}
          <span className="italic text-bronze">one shared direction.</span>
        </>
      }
      description="Architecture projects benefit when design thinking, planning, financial clarity, and site coordination work together."
    >
      <div className="ios-glass-strong rounded-[26px] p-5 sm:p-6">
        <p className="text-sm leading-relaxed text-stone">
          The role descriptions below summarize the responsibilities presented
          on the supplied Zara Architects reference site. They are not a named
          SkyOzark staff roster; individual team names have not been attributed
          to SkyOzark.
        </p>
        <a
          href="https://zaraarchitects.com/our-team"
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex text-xs text-ivory underline decoration-white/25 underline-offset-4 transition-colors hover:text-bronze"
        >
          View source team page
        </a>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {REFERENCE_TEAM_ROLES.map((role, index) => (
          <article
            key={role.number}
            className="ios-glass ios-card-hover rounded-[28px] p-6 sm:p-8"
            style={{ animationDelay: `${index * 55}ms` }}
          >
            <div className="flex items-start gap-4">
              <span className="font-serif text-3xl text-bronze">
                {role.number}
              </span>
              <div>
                <h2 className="font-serif text-2xl font-normal">
                  {role.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-stone">
                  {role.description}
                </p>
              </div>
            </div>
            <ul className="mt-6 grid gap-2.5">
              {role.responsibilities.map((responsibility) => (
                <li
                  key={responsibility}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ivory/85"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-bronze"
                    aria-hidden="true"
                  />
                  {responsibility}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  Approach
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone">
                  {role.approach}
                </p>
              </div>
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-bronze">
                  Focus
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone">
                  {role.focus}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="ios-glass-strong mt-8 flex flex-col gap-5 rounded-[26px] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
            Work together
          </p>
          <p className="mt-2 font-serif text-2xl">
            Bring the right perspectives into your project.
          </p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 self-start rounded-full bg-bronze px-5 py-3 text-xs font-semibold text-obsidian transition-colors hover:bg-ivory sm:self-auto"
        >
          Start a conversation
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </StudioPageFrame>
  );
}
