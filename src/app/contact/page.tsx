import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

import { ProjectInquiryForm } from "@/components/ProjectInquiryForm";
import { StudioPageFrame } from "@/components/StudioPageFrame";
import { createPageMetadata } from "@/lib/seo";
import { STUDIO_INFO } from "@/lib/studio-data";

export const metadata = createPageMetadata({
  title: "Contact",
  description: "Start a conversation with the SkyOzark architecture studio.",
  path: "/contact",
});

const CONTACT_OPTIONS = [
  {
    label: "Email the studio",
    value: "skyozark@gmail.com",
    href: "mailto:skyozark@gmail.com?subject=Project%20inquiry%20for%20SkyOzark",
    icon: Mail,
  },
  {
    label: "Call us",
    value: "+91 97915 40113",
    href: "tel:+919791540113",
    icon: Phone,
  },
  {
    label: "WhatsApp",
    value: "Start a conversation",
    href: "https://wa.me/919791540113",
    icon: ArrowUpRight,
  },
];

export default function ContactPage() {
  return (
    <StudioPageFrame
      eyebrow="Begin a Conversation"
      title={
        <>
          Tell us what you&apos;re{" "}
          <span className="italic text-bronze">imagining.</span>
        </>
      }
      description={`Share a little about the space you have in mind. Our studio in ${STUDIO_INFO.shortLocation} would be glad to hear from you.`}
    >
      <div className="grid items-start gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="grid gap-5">
          <div className="ios-glass-strong rounded-[30px] p-6 sm:p-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
              Get in touch
            </p>
            <h2 className="mt-4 max-w-xl font-serif text-3xl font-normal sm:text-4xl">
              Every thoughtful space begins with a conversation.
            </h2>
            <div className="mt-7 grid gap-3">
              {CONTACT_OPTIONS.map((item) => {
                const Icon = item.icon;
                const external = item.href.startsWith("https://");

                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    className="ios-glass group flex items-center gap-4 rounded-[22px] p-4 transition-colors hover:border-bronze/40 hover:bg-white/[0.08]"
                  >
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-bronze/15 text-bronze">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[9px] font-semibold uppercase tracking-[0.2em] text-stone">
                        {item.label}
                      </span>
                      <span className="mt-1 block truncate text-sm text-ivory">
                        {item.value}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-stone transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bronze"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
          <div className="ios-glass relative overflow-hidden rounded-[28px] p-6">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_25%,rgba(214,185,140,0.18),transparent_48%)]" />
            <div className="relative">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-bronze backdrop-blur-xl">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
                Our studio
              </p>
              <h2 className="mt-2 font-serif text-2xl font-normal">
                {STUDIO_INFO.shortLocation}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-stone">
                Architecture, interiors, and construction shaped around
                thoughtful everyday living.
              </p>
              <Link
                href="/services"
                className="group mt-5 inline-flex items-center gap-2 text-xs font-medium text-ivory transition-colors hover:text-bronze"
              >
                Explore our services
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        <div className="ios-glass-strong rounded-[30px] p-6 sm:p-9">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-bronze">
            Project Inquiry
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
            Tell us what you&apos;re planning.
          </h2>
          <p className="mt-3 mb-7 text-sm leading-relaxed text-stone">
            Share a few details and we&apos;ll be ready to start a conversation.
          </p>
          <ProjectInquiryForm />
        </div>
      </div>
      <section className="ios-glass mt-6 overflow-hidden rounded-[28px] p-2">
        <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:px-5">
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.26em] text-bronze">
              Studio Location
            </p>
            <h2 className="mt-1 font-serif text-2xl">{STUDIO_INFO.shortLocation}</h2>
            <p className="mt-1 text-xs text-stone">
              City-level map; an exact SkyOzark street address has not been provided.
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Chennai%2C%20India"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-ivory underline decoration-white/25 underline-offset-4 transition-colors hover:text-bronze"
          >
            Open in Maps
          </a>
        </div>
        <iframe
          title="Approximate SkyOzark location in Chennai, India"
          src="https://maps.google.com/maps?q=Chennai%2C%20India&z=12&output=embed"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-[300px] w-full rounded-[20px] border-0 sm:h-[380px]"
        />
      </section>
    </StudioPageFrame>
  );
}
