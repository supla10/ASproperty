import { ArrowRight, BadgeCheck, MapPin, Phone, Star } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-cream">
      <div className="pointer-events-none absolute inset-0 grain opacity-70" />
      <div className="pointer-events-none absolute -left-32 top-20 size-[26rem] rounded-full bg-gold/10 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pt-14 lg:px-8 lg:pb-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-14">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              <MapPin className="size-3.5 text-gold" />
              Karanjade · Panvel · Navi Mumbai
            </span>

            <h1 className="mt-6 font-display text-[2.7rem] font-semibold leading-[1.04] text-brand text-balance sm:text-6xl lg:text-[4.1rem]">
              Find the home
              <br />
              you&apos;ve been
              <span className="relative ml-2 inline-block whitespace-nowrap italic text-gold">
                dreaming of.
                <svg
                  aria-hidden
                  viewBox="0 0 200 12"
                  className="absolute -bottom-1 left-0 h-2.5 w-full text-gold/50"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 8C40 3 80 2 120 5c30 2 50 3 78 1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/70 sm:text-lg">
              Verified 1, 2 and 3 BHK homes in Karanjade and Panvel — personally
              inspected, fairly priced and explained without the jargon. Buying,
              selling or renting, we walk with you from first visit to handover.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#properties"
                className="group inline-flex items-center gap-2 rounded-full bg-brand px-6 py-3.5 text-sm font-semibold text-cream shadow-[0_18px_40px_-20px_rgba(6,42,32,0.9)] transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Explore properties
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href={`tel:${site.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/50 px-6 py-3.5 text-sm font-semibold text-brand transition-colors hover:bg-white"
              >
                <Phone className="size-4 text-gold" />
                {site.phoneDisplay}
              </a>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2.5">
                  {["RP", "AS", "PN", "MK"].map((initials, i) => (
                    <span
                      key={initials}
                      className="grid size-9 place-items-center rounded-full border-2 border-cream bg-brand text-[0.6rem] font-bold text-cream"
                      style={{ backgroundColor: i % 2 ? "#14503d" : "#0b3b2e" }}
                    >
                      {initials}
                    </span>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-gold">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-xs font-medium text-ink/60">
                    Trusted by 500+ families
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-ink/60">
                <BadgeCheck className="size-4 text-brand" />
                Every listing personally verified
              </div>
            </div>
          </div>

          <div className="fade-up-delay relative">
            <div className="absolute -inset-3 hidden rounded-[2.6rem] border border-gold/30 sm:block" />
            <div className="relative overflow-hidden rounded-[2rem] bg-brand-dark shadow-[0_30px_80px_-40px_rgba(6,42,32,0.8)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80"
                alt="Modern residential building in Panvel with landscaped entrance"
                className="h-[24rem] w-full object-cover sm:h-[30rem] lg:h-[34rem]"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/85 via-brand-dark/10 to-transparent" />

              <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 rounded-2xl border border-white/15 bg-brand-dark/60 p-4 backdrop-blur-md sm:inset-x-5 sm:bottom-5">
                <div>
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                    Featured this week
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-cream">
                    Sai Residency · 2 BHK
                  </p>
                  <p className="text-xs text-cream/70">
                    Karanjade, Panvel · 980 sq.ft
                  </p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="text-[0.65rem] uppercase tracking-wider text-cream/60">
                    Starting
                  </p>
                  <p className="font-display text-2xl font-semibold text-gold">
                    ₹71.5 L
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -left-3 top-6 hidden rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-lg backdrop-blur sm:block lg:-left-8">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink/50">
                Ready to move
              </p>
              <p className="mt-0.5 font-display text-lg font-semibold text-brand">
                1 BHK from ₹47 L
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-brand/10 bg-sand/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-brand/10 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            { value: "500+", label: "Families settled" },
            { value: "150+", label: "Properties closed" },
            { value: "12+", label: "Years in Panvel" },
            { value: "100%", label: "Verified listings" },
          ].map((stat) => (
            <div key={stat.label} className="px-2 py-5 text-center sm:py-6">
              <p className="font-display text-2xl font-semibold text-brand sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-ink/55">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
