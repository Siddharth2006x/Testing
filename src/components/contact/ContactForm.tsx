"use client";

import { useId, useState, type FormEvent } from "react";

import { Icon } from "@/components/ui/Icon";
import { MagneticButton } from "@/components/ui/MagneticButton";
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
  "glass-input w-full rounded-2xl px-4 py-3 text-[0.9rem] text-fg placeholder:text-muted/55 focus:outline-none";

const labelClass = "mb-2 block text-[0.78rem] font-medium text-fg/85";

export function ContactForm() {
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

    // The honeypot is invisible to people, so anything in it came from a bot.
    if (values.company.trim().length > 0) {
      setStatus("success");
      setFeedback("Thank you — your message has been received.");
      setValues(initialValues);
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
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${formId}-name`} className={labelClass}>
            Full Name
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(event) => update("name")(event.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? `${formId}-name-error` : undefined}
            placeholder="Your name"
            className={cn(inputClass, fieldErrors.name && "border-[#ff8080]/60")}
          />
          {fieldErrors.name ? (
            <p id={`${formId}-name-error`} className="mt-1.5 text-[0.72rem] text-[#ff9d9d]">
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className={labelClass}>
            Email Address
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => update("email")(event.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${formId}-email-error` : undefined}
            placeholder="you@example.com"
            className={cn(inputClass, fieldErrors.email && "border-[#ff8080]/60")}
          />
          {fieldErrors.email ? (
            <p id={`${formId}-email-error`} className="mt-1.5 text-[0.72rem] text-[#ff9d9d]">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-subject`} className={labelClass}>
          Subject <span className="font-normal text-muted/70">(optional)</span>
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
        <label htmlFor={`${formId}-message`} className={labelClass}>
          Message
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={5}
          value={values.message}
          onChange={(event) => update("message")(event.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `${formId}-message-error` : undefined}
          placeholder="Tell me a little about what you have in mind…"
          className={cn(
            inputClass,
            "resize-y",
            fieldErrors.message && "border-[#ff8080]/60",
          )}
        />
        {fieldErrors.message ? (
          <p id={`${formId}-message-error`} className="mt-1.5 text-[0.72rem] text-[#ff9d9d]">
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

      <MagneticButton
        type="submit"
        size="lg"
        icon={submitting ? "loader" : "send"}
        iconPosition="left"
        disabled={submitting}
        className="w-full"
      >
        {submitting ? "Sending…" : "Send Message"}
      </MagneticButton>

      <p className="text-[0.72rem] text-muted/70">
        Your details are used only to reply to you.
      </p>

      <div
        role="status"
        aria-live="polite"
        className={cn(
          "flex items-start gap-2.5 rounded-2xl border px-4 py-3 text-[0.82rem] transition-colors duration-300 empty:hidden",
          status === "success" && "border-gold/40 bg-gold/10 text-gold-light",
          status === "unavailable" &&
            "border-gold/25 bg-white/[0.03] text-muted",
          status === "error" &&
            "border-[#ff8080]/35 bg-[#ff8080]/10 text-[#ffb0b0]",
          (status === "idle" || status === "submitting") &&
            "border-transparent bg-transparent text-transparent",
        )}
      >
        {feedback ? (
          <Icon
            name={status === "error" ? "error" : "info"}
            className="mt-0.5 size-4 shrink-0"
          />
        ) : null}
        <span>{feedback}</span>
      </div>
    </form>
  );
}
