"use client";

import { useState } from "react";
import {
  Clock,
  Instagram,
  Loader2,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { site } from "@/lib/site";

const interests = [
  "Buying a home",
  "Selling my property",
  "Looking for a rental",
  "Home loan guidance",
  "Just exploring",
];

type FormState = {
  name: string;
  phone: string;
  interest: string;
  message: string;
};

const empty: FormState = {
  name: "",
  phone: "",
  interest: interests[0],
  message: "",
};

export function Contact() {
  const [form, setForm] = useState<FormState>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [sending, setSending] = useState(false);

  const update = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please tell us your name.";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, "").slice(-10)))
      next.phone = "Enter a valid 10-digit mobile number.";
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    setSending(true);
    const text = [
      `Hi Dream Home, I'm ${form.name.trim()}.`,
      `I'm interested in: ${form.interest}.`,
      `My contact number is ${form.phone.trim()}.`,
      form.message.trim() ? `Message: ${form.message.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
    const win = window.open(url, "_blank", "noopener,noreferrer");
    setSending(false);
    if (win) {
      toast.success("Opening WhatsApp", {
        description: "Send the pre-filled message and we'll reply shortly.",
      });
      setForm(empty);
    } else {
      toast.error("Couldn't open WhatsApp", {
        description: `Please call us on ${site.phoneDisplay} instead.`,
      });
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden bg-brand-dark py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] grain" />
      <div className="pointer-events-none absolute -left-24 top-0 size-96 rounded-full bg-brand-soft blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 size-80 rounded-full bg-gold/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Let&apos;s talk
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-cream text-balance sm:text-[2.7rem]">
              Tell us what a dream home looks like to you
            </h2>
            <p className="mt-4 max-w-lg text-cream/65">
              Share a few details and we&apos;ll come back with honest options,
              real prices and a time for your site visit. No spam, no pressure.
            </p>

            <div className="mt-8 space-y-3">
              <a
                href={`tel:${site.phoneRaw}`}
                className="group flex items-center gap-4 rounded-2xl border border-cream/10 bg-cream/[0.04] p-4 transition-colors hover:border-gold/40"
              >
                <span className="grid size-11 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/25">
                  <Phone className="size-5" />
                </span>
                <span>
                  <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-cream/45">
                    Call directly
                  </span>
                  <span className="font-display text-lg font-semibold text-cream">
                    {site.phoneDisplay}
                  </span>
                </span>
                <span className="ml-auto text-xs font-semibold text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  Tap to call
                </span>
              </a>

              <a
                href={`https://wa.me/${site.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-cream/10 bg-cream/[0.04] p-4 transition-colors hover:border-gold/40"
              >
                <span className="grid size-11 place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/25">
                  <MessageCircle className="size-5" />
                </span>
                <span>
                  <span className="block text-[0.65rem] uppercase tracking-[0.18em] text-cream/45">
                    WhatsApp
                  </span>
                  <span className="font-display text-lg font-semibold text-cream">
                    Chat with us
                  </span>
                </span>
                <span className="ml-auto text-xs font-semibold text-gold opacity-0 transition-opacity group-hover:opacity-100">
                  Open chat
                </span>
              </a>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-3 rounded-2xl border border-cream/10 bg-cream/[0.04] p-4">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-cream/45">
                      Office
                    </p>
                    <p className="mt-1 text-sm font-medium text-cream/85">
                      {site.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-cream/10 bg-cream/[0.04] p-4">
                  <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-[0.18em] text-cream/45">
                      Visiting hours
                    </p>
                    <p className="mt-1 text-sm font-medium text-cream/85">
                      {site.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cream/70 transition-colors hover:text-gold"
              >
                <Instagram className="size-4" />
                {site.handle}
              </a>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  site.mapQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cream/70 transition-colors hover:text-gold"
              >
                <MapPin className="size-4" />
                Open in Google Maps
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-cream/10 bg-cream p-6 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.7)] sm:p-8">
            <h3 className="font-display text-2xl font-semibold text-brand">
              Book a site visit
            </h3>
            <p className="mt-1 text-sm text-ink/55">
              Fill this in and it opens WhatsApp with your message ready to send.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/55"
                  >
                    Your name
                  </label>
                  <input
                    id="name"
                    value={form.name}
                    onChange={(e) => update("name", e.target.value)}
                    placeholder="e.g. Rahul Patil"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.name}
                    </p>
                  )}
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/55"
                  >
                    Mobile number
                  </label>
                  <input
                    id="phone"
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    placeholder="10-digit number"
                    inputMode="tel"
                    autoComplete="tel"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="interest"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/55"
                >
                  I&apos;m interested in
                </label>
                <select
                  id="interest"
                  value={form.interest}
                  onChange={(e) => update("interest", e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-border bg-white px-4 text-sm text-ink outline-none transition-colors focus:border-gold"
                >
                  {interests.map((interest) => (
                    <option key={interest} value={interest}>
                      {interest}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/55"
                >
                  Anything else? <span className="font-normal normal-case text-ink/35">(optional)</span>
                </label>
                <textarea
                  id="message"
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  placeholder="Budget, preferred area, 1 BHK or 2 BHK…"
                  rows={3}
                  className="mt-1.5 w-full resize-none rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70"
              >
                {sending ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Send className="size-4" />
                )}
                Send on WhatsApp
              </button>
              <p className="text-center text-[0.7rem] text-ink/45">
                Prefer to talk? Call{" "}
                <a
                  href={`tel:${site.phoneRaw}`}
                  className="font-semibold text-brand hover:text-gold"
                >
                  {site.phoneDisplay}
                </a>
                . We reply within the hour during office hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
