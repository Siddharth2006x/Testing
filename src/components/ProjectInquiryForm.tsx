"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

const FIELD_CLASS =
  "mt-2 w-full rounded-2xl border border-white/15 bg-white/[0.045] px-4 py-3 text-sm text-ivory outline-none transition duration-300 placeholder:text-stone/60 hover:border-white/25 focus:border-bronze/70 focus:bg-white/[0.075]";

export function ProjectInquiryForm() {
  const [deliveryNote, setDeliveryNote] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const project = String(formData.get("project") ?? "").trim();
    const subject = `Project inquiry from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      "",
      "About the project:",
      project,
    ].join("\n");
    const query = new URLSearchParams({ subject, body });

    window.location.href = `mailto:skyozark@gmail.com?${query.toString()}`;
    setDeliveryNote(
      "Your email app should open with this inquiry prepared. Review it and press Send there to complete delivery.",
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid gap-5"
      aria-describedby="form-delivery-note"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-xs font-medium text-ivory/90">
          Name <span className="text-bronze" aria-hidden="true">*</span>
          <input
            className={FIELD_CLASS}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
          />
        </label>
        <label className="block text-xs font-medium text-ivory/90">
          Email address{" "}
          <span className="text-bronze" aria-hidden="true">
            *
          </span>
          <input
            className={FIELD_CLASS}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
          />
        </label>
      </div>
      <label className="block text-xs font-medium text-ivory/90">
        Phone number <span className="text-bronze" aria-hidden="true">*</span>
        <input
          className={FIELD_CLASS}
          type="tel"
          name="phone"
          autoComplete="tel"
          placeholder="+91 98765 43210"
          required
        />
      </label>
      <label className="block text-xs font-medium text-ivory/90">
        About your project{" "}
        <span className="text-bronze" aria-hidden="true">
          *
        </span>
        <textarea
          className={`${FIELD_CLASS} min-h-36 resize-y`}
          name="project"
          rows={5}
          placeholder="Tell us about the space, your goals, and what you have in mind."
          required
        />
      </label>
      <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p
          id="form-delivery-note"
          className="max-w-md text-xs leading-relaxed text-stone"
          aria-live="polite"
        >
          {deliveryNote ||
            "Submitting opens your email app; your details are not stored on this website."}
        </p>
        <button
          type="submit"
          className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-bronze px-6 py-3.5 text-xs font-semibold tracking-wide text-obsidian shadow-[0_12px_30px_-8px_rgba(214,185,140,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ivory"
        >
          Send message
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </button>
      </div>
    </form>
  );
}
