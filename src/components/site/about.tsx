import Image from "next/image";
import {
  ArrowUpRight,
  BadgeCheck,
  Handshake,
  Heart,
  Instagram,
  MapPin,
  Phone,
} from "lucide-react";
import { site } from "@/lib/site";

const points = [
  {
    icon: MapPin,
    title: "We actually live here",
    text: "Karanjade, Kalundre, Old and New Panvel — we know the streets, buildings and what each pocket really feels like.",
  },
  {
    icon: Handshake,
    title: "Straight answers, no pressure",
    text: "We will tell you when a deal is not worth it. Honest guidance has kept our families coming back for 12 years.",
  },
  {
    icon: BadgeCheck,
    title: "Paperwork done properly",
    text: "Title checks, loan coordination, stamp duty and registration — handled with the care your biggest purchase deserves.",
  },
  {
    icon: Heart,
    title: "Here after handover",
    text: "Society formalities, interiors, rentals — a quick call is all it takes, long after the keys change hands.",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream py-20 sm:py-24">
      <div className="pointer-events-none absolute right-0 top-24 h-72 w-72 rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-gold/30" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-3 shadow-[0_30px_80px_-45px_rgba(6,42,32,0.7)]">
              <div className="relative overflow-hidden rounded-[1.5rem] bg-brand-dark">
                <Image
                  src="/dream-home-instagram.png"
                  alt="Dream Home Instagram profile showing property posts and client handovers"
                  width={320}
                  height={660}
                  className="h-auto w-full object-cover"
                  sizes="(max-width: 768px) 90vw, 420px"
                />
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Dream Home on Instagram"
                  className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent p-5 opacity-0 transition-opacity hover:opacity-100"
                >
                  <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2 text-xs font-semibold text-brand">
                    <Instagram className="size-4" />
                    Follow {site.handle}
                  </span>
                </a>
              </div>
            </div>

            <div className="absolute -right-2 bottom-10 rounded-2xl border border-border bg-card px-4 py-3 shadow-xl sm:-right-8">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink/45">
                On Instagram
              </p>
              <p className="mt-0.5 font-display text-lg font-semibold text-brand">
                {site.handle}
              </p>
              <p className="text-[0.65rem] text-ink/50">
                98 followers · 27 posts of real handovers
              </p>
            </div>
          </div>

          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Meet Dream Home
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand text-balance sm:text-[2.6rem]">
              Your neighbours in Karanjade, not just another broker
            </h2>
            <p className="mt-4 text-ink/70">
              Dream Home is a small, family-run property consultancy in Panvel.
              From the congratulations posts on our Instagram to the families
              who still call us years later, we measure success by the trust we
              keep — not the number of listings we push.
            </p>
            <p className="mt-3 text-ink/60">
              Whether it&apos;s your first 1 BHK or a 3 BHK upgrade, you&apos;ll
              deal directly with Harsha — the same person who shows you the flat,
              negotiates the price and follows up on registration.
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              {points.map((point) => (
                <div key={point.title} className="flex gap-3">
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg bg-brand/10 text-brand">
                    <point.icon className="size-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-brand">
                      {point.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink/60">
                      {point.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-brand-dark"
              >
                <Instagram className="size-4" />
                Follow our journey
                <ArrowUpRight className="size-3.5" />
              </a>
              <a
                href={`tel:${site.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-brand/20 px-5 py-3 text-sm font-semibold text-brand transition-colors hover:bg-white"
              >
                <Phone className="size-4 text-gold" />
                Talk to Harsha
              </a>
            </div>

            <div className="mt-7 flex items-center gap-3 border-t border-border pt-5">
              <span className="grid size-11 place-items-center rounded-full bg-brand font-display text-lg font-semibold text-gold">
                H
              </span>
              <div>
                <p className="font-display text-base font-semibold text-brand">
                  Harsha
                </p>
                <p className="text-xs text-ink/55">
                  Founder · Dream Home Property Consultants
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
