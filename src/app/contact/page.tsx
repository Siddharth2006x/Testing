import type { Metadata } from "next";

import { ContactForm } from "@/components/contact/ContactForm";
import { SocialRail } from "@/components/layout/SocialRail";
import { Scene } from "@/components/three/Scene";
import { GlassCard } from "@/components/ui/GlassCard";
import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { PageHeader } from "@/components/ui/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { profile } from "@/data/profile";
import { canonicalFor } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Let's build something extraordinary — reach Siddharth P by email, LinkedIn, GitHub or Instagram.",
  alternates: { canonical: canonicalFor("/contact") },
};

const metaLabel =
  "font-mono text-[0.58rem] tracking-[0.22em] text-muted uppercase";

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact me"
        title="Let's Build Something Extraordinary."
        description="Have an idea, project or opportunity? Let's connect."
        visual={<Scene name="envelope" className="h-full w-full" />}
      />

      <Section id="reach-out" label="Get in touch" className="pt-6 md:pt-10">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8">
          <Reveal>
            <GlassCard material="crystal" className="p-6 sm:p-8">
              <div className="mb-6 space-y-2">
                <h2 className="font-display text-xl font-semibold text-fg">
                  Send a message
                </h2>
                <p className="text-[0.86rem] leading-relaxed text-muted">
                  Fill in the form below. When a delivery service is connected to
                  the site the message goes straight to my inbox — if none is
                  connected, the form will say so and point you at the direct
                  links instead.
                </p>
              </div>

              <ContactForm />
            </GlassCard>
          </Reveal>

          <div className="flex flex-col gap-5">
            <Reveal delay={0.06}>
              <GlassCard material="smoked" className="flex flex-col gap-5 p-6">
                <div className="flex items-start gap-3">
                  <Icon name="mail" className="mt-0.5 size-[1.15rem] shrink-0 text-gold" />
                  <div className="min-w-0">
                    <p className={metaLabel}>Email</p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-[0.88rem] break-all text-fg/90 transition-colors duration-300 hover:text-gold-light"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Icon name="mapPin" className="mt-0.5 size-[1.15rem] shrink-0 text-gold" />
                  <div>
                    <p className={metaLabel}>Location</p>
                    <p className="text-[0.88rem] leading-relaxed text-fg/90">
                      {profile.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Icon name="circleDot" className="mt-0.5 size-[1.15rem] shrink-0 text-gold" />
                  <div>
                    <p className={metaLabel}>Availability</p>
                    <p className="text-[0.88rem] leading-relaxed text-fg/90">
                      {profile.availability}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </Reveal>

            <Reveal delay={0.12}>
              <GlassCard material="liquid" className="flex flex-col gap-4 p-6">
                <p className={metaLabel}>Socials</p>
                <SocialRail showLabels />
              </GlassCard>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="glass rounded-3xl px-5 py-4 text-[0.78rem] leading-relaxed text-muted">
                Replies are read personally. If time matters, say so in the
                subject line and write to the email address directly.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-8">
          <GlassCard
            material="metal"
            className="flex flex-wrap items-center justify-between gap-5 p-6 sm:p-8"
          >
            <div className="max-w-xl space-y-2">
              <h2 className="font-display text-lg font-semibold text-fg">
                Prefer to see the work first?
              </h2>
              <p className="text-[0.86rem] leading-relaxed text-muted">
                Every project is documented with the status it genuinely has —
                including the ones still in progress.
              </p>
            </div>
            <MagneticButton href="/projects" size="lg" icon="arrowRight">
              Browse selected works
            </MagneticButton>
          </GlassCard>
        </Reveal>
      </Section>
    </>
  );
}
