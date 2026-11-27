import {
  Banknote,
  FileText,
  Home,
  KeyRound,
  MapPinned,
  Tag,
} from "lucide-react";
import { services } from "@/lib/site";

const icons = {
  home: Home,
  tag: Tag,
  key: KeyRound,
  banknote: Banknote,
  file: FileText,
  map: MapPinned,
} as const;

export function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-brand py-20 sm:py-24">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] grain" />
      <div className="pointer-events-none absolute -right-24 -top-24 size-96 rounded-full bg-gold/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 size-96 rounded-full bg-brand-soft blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            How we help
          </span>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-cream sm:text-[2.6rem]">
            One local team, from first visit to final keys
          </h2>
          <p className="mt-3 text-cream/65">
            Property in Panvel moves fast and paperwork can get messy. We keep
            the whole journey — search, negotiation, loan, registration —
            under one roof.
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[service.icon as keyof typeof icons];
            return (
              <div
                key={service.title}
                className="group relative overflow-hidden rounded-2xl border border-cream/10 bg-cream/[0.045] p-6 transition-colors hover:border-gold/40 hover:bg-cream/[0.08]"
              >
                <span className="absolute right-5 top-4 font-display text-5xl font-semibold text-cream/[0.06]">
                  0{index + 1}
                </span>
                <span className="grid size-12 place-items-center rounded-xl bg-gold/15 text-gold ring-1 ring-gold/25 transition-colors group-hover:bg-gold group-hover:text-brand-dark">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold text-cream">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/60">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gold/25 bg-brand-dark/40 px-6 py-5 sm:flex-row sm:items-center">
          <p className="text-sm text-cream/80">
            Not sure where to start? Tell us your budget and we&apos;ll shortlist
            three homes worth visiting.
          </p>
          <a
            href="#contact"
            className="shrink-0 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-brand-dark transition-colors hover:bg-gold-soft"
          >
            Get a free shortlist
          </a>
        </div>
      </div>
    </section>
  );
}
