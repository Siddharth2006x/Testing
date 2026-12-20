"use client";

import { useId, useState, type FormEvent } from "react";

import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile, socials } from "@/data/profile";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error" | "unavailable";

/**
 * The site is a static export, so there is no server of our own to receive the
 * form. Point this at any endpoint that accepts a JSON POST (Formspree, Tally,
 * a serverless function, an automation webhook). When it is unset the form says
 * so plainly instead of pretending the message was delivered.
 */
const ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT ?? "";

const NOT_CONNECTED_MESSAGE =
  "This message could not be sent because no delivery service is connected to this site yet. Please reach out through one of the social links instead — they are checked regularly.";

const initialValues = { name: "", email: "", subject: "", message: "", company: "" };

const inputClass =
  "w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-[0.9rem] text-white placeholder:text-muted/55 transition-colors duration-300 focus:border-cyan/50 focus:bg-white/[0.05] focus:outline-none";

export function Contact() {
  const formId = useId();
  const [values, setValues] = useState(initialValues);
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const update = (key: keyof typeof initialValues) => (value: string) =>
    setValues((current) => ({ ...current, [key]: value }));

  function validate() {
    const errors: Record<string, string> = {};
    if (values.name.trim().length < 2) errors.name = "Please enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      errors.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10)
      errors.message = "Please add a little more detail.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    setFeedback("");
    if (!validate()) {
      setStatus("error");
      setFeedback("Please correct the highlighted fields.");
      return;
    }

    setStatus("submitting");

    if (!ENDPOINT) {
      setStatus("unavailable");
      setFeedback(NOT_CONNECTED_MESSAGE);
      return;
    }

    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string }
        | null;

      if (response.ok && payload?.ok) {
        setStatus("success");
        setFeedback(
          "Your message has been delivered. Thank you — I will get back to you.",
        );
        setValues(initialValues);
        return;
      }

      setStatus("error");
      setFeedback(
        payload?.error ??
          "Your message could not be sent right now. Please try again.",
      );
    } catch {
      setStatus("error");
      setFeedback(
        "A network error stopped the message from sending. Please try again.",
      );
    }
  }

  const submitting = status === "submitting";

  return (
    <Section id="contact" labelledBy="contact-heading">
      <SectionHeading
        id="contact-heading"
        eyebrow="Contact"
        title="Let's build something"
        highlight="intelligent together"
        description="Open to internships, collaborations and learning opportunities. Send a message below, or reach out directly through any of the links."
        icon="send"
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8">
        {/* Details */}
        <Reveal className="space-y-4">
          <div className="glass space-y-5 rounded-3xl p-6">
            <div className="flex items-start gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-cyan/25 bg-cyan/10">
                <Icon name="mapPin" className="size-[1.05rem] text-cyan" />
              </span>
              <div>
                <p className="font-mono text-[0.64rem] tracking-[0.2em] text-muted uppercase">
                  Based in
                </p>
                <p className="mt-1 text-[0.88rem] text-white/90">
                  {profile.location}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-mint/25 bg-mint/10">
                <Icon name="circleDot" className="size-[1.05rem] text-mint" />
              </span>
              <div>
                <p className="font-mono text-[0.64rem] tracking-[0.2em] text-muted uppercase">
                  Availability
                </p>
                <p className="mt-1 text-[0.88rem] text-white/90">
                  {profile.availability}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-white/12 bg-white/[0.04]">
                <Icon name="mail" className="size-[1.05rem] text-muted" />
              </span>
              <div>
                <p className="font-mono text-[0.64rem] tracking-[0.2em] text-muted uppercase">
                  Email
                </p>
                {profile.email ? (
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block text-[0.88rem] text-white/90 transition-colors duration-300 hover:text-cyan"
                  >
                    {profile.email}
                  </a>
                ) : (
                  <p className="mt-1 text-[0.84rem] leading-relaxed text-muted">
                    No public address has been published. Use the form or a
                    social link below.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-6">
            <h3 className="font-mono text-[0.64rem] tracking-[0.2em] text-muted uppercase">
              Find me online
            </h3>
            <ul className="mt-4 space-y-3">
              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-3 transition-colors duration-300 hover:border-cyan/40 hover:bg-white/[0.05]"
                  >
                    <span>
                      <span className="block text-[0.86rem] font-medium text-white/90">
                        {social.label}
                      </span>
                      <span className="block font-mono text-[0.72rem] text-muted">
                        {social.handle}
                      </span>
                    </span>
                    <Icon
                      name="arrowUpRight"
                      className="size-4 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Form */}
        <Reveal delay={0.08}>
          <div className="glass-strong rounded-[2rem] p-6 sm:p-8">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={`${formId}-name`}
                    className="mb-2 block text-[0.78rem] font-medium text-white/85"
                  >
                    Your name
                  </label>
                  <input
                    id={`${formId}-name`}
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => update("name")(event.target.value)}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={
                      fieldErrors.name ? `${formId}-name-error` : undefined
                    }
                    placeholder="Jane Doe"
                    className={cn(
                      inputClass,
                      fieldErrors.name && "border-[#ff8080]/60",
                    )}
                  />
                  {fieldErrors.name ? (
                    <p
                      id={`${formId}-name-error`}
                      className="mt-1.5 text-[0.72rem] text-[#ff9d9d]"
                    >
                      {fieldErrors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-email`}
                    className="mb-2 block text-[0.78rem] font-medium text-white/85"
                  >
                    Email address
                  </label>
                  <input
                    id={`${formId}-email`}
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => update("email")(event.target.value)}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={
                      fieldErrors.email ? `${formId}-email-error` : undefined
                    }
                    placeholder="you@example.com"
                    className={cn(
                      inputClass,
                      fieldErrors.email && "border-[#ff8080]/60",
                    )}
                  />
                  {fieldErrors.email ? (
                    <p
                      id={`${formId}-email-error`}
                      className="mt-1.5 text-[0.72rem] text-[#ff9d9d]"
                    >
                      {fieldErrors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor={`${formId}-subject`}
                  className="mb-2 block text-[0.78rem] font-medium text-white/85"
                >
                  Subject{" "}
                  <span className="font-normal text-muted/70">(optional)</span>
                </label>
                <input
                  id={`${formId}-subject`}
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(event) => update("subject")(event.target.value)}
                  placeholder="Internship opportunity"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor={`${formId}-message`}
                  className="mb-2 block text-[0.78rem] font-medium text-white/85"
                >
                  Message
                </label>
                <textarea
                  id={`${formId}-message`}
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(event) => update("message")(event.target.value)}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? `${formId}-message-error` : undefined
                  }
                  placeholder="Tell me a little about what you have in mind…"
                  className={cn(inputClass, "resize-y", fieldErrors.message && "border-[#ff8080]/60")}
                />
                {fieldErrors.message ? (
                  <p
                    id={`${formId}-message-error`}
                    className="mt-1.5 text-[0.72rem] text-[#ff9d9d]"
                  >
                    {fieldErrors.message}
                  </p>
                ) : null}
              </div>

              {/* Honeypot — hidden from humans and assistive tech */}
              <div aria-hidden className="hidden">
                <label htmlFor={`${formId}-company`}>Company</label>
                <input
                  id={`${formId}-company`}
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.company}
                  onChange={(event) => update("company")(event.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <MagneticButton
                  type="submit"
                  size="lg"
                  icon={submitting ? "loader" : "send"}
                  iconPosition="left"
                  disabled={submitting}
                >
                  {submitting ? "Sending…" : "Send Message"}
                </MagneticButton>

                <p className="text-[0.72rem] text-muted/70">
                  Your details are used only to reply to you.
                </p>
              </div>

              <div
                role="status"
                aria-live="polite"
                className={cn(
                  "min-h-12 rounded-2xl border px-4 py-3 text-[0.82rem] transition-colors duration-300 empty:hidden",
                  status === "success" &&
                    "border-mint/35 bg-mint/10 text-mint",
                  status === "error" &&
                    "border-[#ff8080]/35 bg-[#ff8080]/10 text-[#ffb0b0]",
                  status === "unavailable" &&
                    "border-white/12 bg-white/[0.04] text-muted",
                  status === "idle" &&
                    "border-transparent bg-transparent text-transparent",
                )}
              >
                {feedback}
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
