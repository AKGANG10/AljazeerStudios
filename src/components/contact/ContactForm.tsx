"use client";

import { useRef, useState } from "react";
import {
  normalizeContact,
  PROJECT_TYPES,
  validateContact,
  type ContactErrors,
  type ContactPayload,
  type ContactResponse,
} from "@/lib/contact";
import { Arrow } from "@/components/ui/ArrowLink";

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "sent"; mode: "delivered" | "development" }
  | { kind: "error"; message: string };

const fieldBase =
  "peer w-full border-0 border-b border-line-strong bg-transparent px-0 pb-3 pt-2 text-lg text-ink outline-none transition-colors placeholder:text-muted/50 focus:border-accent aria-[invalid=true]:border-red-400";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const payload = normalizeContact(data);
    const clientErrors = validateContact(payload);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length) {
      const first = Object.keys(clientErrors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus({ kind: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, website: data.website ?? "" }),
      });
      const body = (await res.json()) as ContactResponse;
      if (body.ok) {
        setStatus({ kind: "sent", mode: body.mode });
        formRef.current?.reset();
      } else if (body.error === "validation") {
        setErrors(body.errors);
        setStatus({ kind: "idle" });
      } else if (body.error === "not_configured") {
        setStatus({ kind: "error", message: "The enquiry form is not connected yet. Please try again later." });
      } else {
        setStatus({ kind: "error", message: "Something went wrong while sending. Please try again." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error. Please check your connection and try again." });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="border-t border-line pt-10">
        <p className="label text-accent">{status.mode === "development" ? "Development mode" : "Received"}</p>
        <p className="font-display mt-6 text-h2 uppercase">
          {status.mode === "development" ? "Validated, not sent" : "Thank you"}
        </p>
        <p className="mt-6 max-w-md text-muted">
          {status.mode === "development"
            ? "Your enquiry passed validation, but no delivery integration is configured (CONTACT_WEBHOOK_URL), so nothing was sent."
            : "Your enquiry has been delivered. We'll be in touch."}
        </p>
        <button
          type="button"
          onClick={() => setStatus({ kind: "idle" })}
          className="label mt-10 border-b border-line-strong pb-1 transition-colors hover:border-accent hover:text-accent"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const field = (name: keyof ContactPayload) => ({
    id: `contact-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
  });

  const error = (name: keyof ContactPayload) =>
    errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-2 text-sm text-red-300">
        {errors[name]}
      </p>
    ) : null;

  const busy = status.kind === "submitting";

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-10 md:grid-cols-2" aria-busy={busy}>
      <div>
        <label htmlFor="contact-name" className="label text-muted">
          Name *
        </label>
        <input {...field("name")} type="text" autoComplete="name" required className={fieldBase} />
        {error("name")}
      </div>
      <div>
        <label htmlFor="contact-email" className="label text-muted">
          Email *
        </label>
        <input {...field("email")} type="email" autoComplete="email" required className={fieldBase} />
        {error("email")}
      </div>
      <div>
        <label htmlFor="contact-company" className="label text-muted">
          Company
        </label>
        <input {...field("company")} type="text" autoComplete="organization" className={fieldBase} />
      </div>
      <div>
        <label htmlFor="contact-projectType" className="label text-muted">
          Project type *
        </label>
        <select {...field("projectType")} required defaultValue="" className={`${fieldBase} appearance-none bg-bg`}>
          <option value="" disabled>
            Select…
          </option>
          {PROJECT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {error("projectType")}
      </div>
      <div className="md:col-span-2">
        <label htmlFor="contact-message" className="label text-muted">
          Message *
        </label>
        <textarea {...field("message")} rows={5} required className={`${fieldBase} resize-y`} />
        {error("message")}
      </div>

      {/* Honeypot (hidden from people and assistive tech) */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-6 md:col-span-2">
        <p aria-live="polite" className="text-sm text-red-300">
          {status.kind === "error" ? status.message : ""}
        </p>
        <button
          type="submit"
          disabled={busy}
          className="group inline-flex h-12 items-center gap-3 rounded-[2px] bg-ink px-6 text-[0.8125rem] font-medium uppercase tracking-[0.06em] text-bg transition-colors duration-300 hover:bg-accent disabled:opacity-60"
        >
          {busy ? "Sending…" : "Send enquiry"}
          <Arrow />
        </button>
      </div>
    </form>
  );
}
