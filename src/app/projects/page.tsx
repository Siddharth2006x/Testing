import type { Metadata } from "next";

import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { documentedProjects, projects } from "@/data/projects";
import { canonicalFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected works — AI assistants, sustainability software, web experiences and embedded experiments, each labelled with its real status.",
  alternates: { canonical: canonicalFor("/projects") },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Selected works"
        title="Selected Works."
        description="Every project below carries its real status. Where work is still in progress, or where no verified detail has been supplied yet, the entry says so instead of implying more than exists."
      />

      <Section id="works" label="Project catalogue" className="pt-4 md:pt-8">
        <ProjectsExplorer />

        <Reveal className="mt-10">
          <GlassCard material="liquid" className="flex flex-wrap gap-8 p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <Icon name="boxes" className="size-5 text-gold" />
              <div>
                <p className="font-display text-lg font-semibold text-fg">
                  {projects.length}
                </p>
                <p className="font-mono text-[0.6rem] tracking-[0.2em] text-muted uppercase">
                  Entries listed
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Icon name="badge" className="size-5 text-gold" />
              <div>
                <p className="font-display text-lg font-semibold text-fg">
                  {documentedProjects.length}
                </p>
                <p className="font-mono text-[0.6rem] tracking-[0.2em] text-muted uppercase">
                  Fully documented
                </p>
              </div>
            </div>
            <div className="ml-auto flex items-center">
              <MagneticButton href="/contact" icon="send" iconPosition="left">
                Work with me
              </MagneticButton>
            </div>
          </GlassCard>
        </Reveal>
      </Section>
    </>
  );
}
