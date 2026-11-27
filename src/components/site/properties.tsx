"use client";

import { useMemo, useState } from "react";
import {
  ArrowRight,
  Bath,
  BedDouble,
  Check,
  MapPin,
  Maximize,
  MessageCircle,
  Phone,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { site, properties, type Property } from "@/lib/site";
import { cn } from "@/lib/utils";

const bhkOptions = ["All", "1 BHK", "2 BHK", "3 BHK"] as const;
const budgetOptions = [
  { label: "Any budget", min: 0, max: Infinity },
  { label: "Under ₹50 L", min: 0, max: 50 },
  { label: "₹50 L – ₹75 L", min: 50, max: 75 },
  { label: "₹75 L+", min: 75, max: Infinity },
] as const;

function priceLabel(price: number) {
  return price >= 100 ? `₹${(price / 100).toFixed(2)} Cr` : `₹${price} L`;
}

function waLink(property?: Property) {
  const text = property
    ? `Hi Dream Home, I'm interested in ${property.title} (${property.bhk} BHK, ${priceLabel(
        property.price
      )}) in ${property.location}. Please share more details.`
    : "Hi Dream Home, I'd like help finding a property in Karanjade / Panvel.";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function Properties() {
  const [query, setQuery] = useState("");
  const [bhk, setBhk] = useState<(typeof bhkOptions)[number]>("All");
  const [budget, setBudget] = useState(0);
  const [selected, setSelected] = useState<Property | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const range = budgetOptions[budget];
    return properties.filter((p) => {
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      const matchesBhk = bhk === "All" || `${p.bhk} BHK` === bhk;
      const matchesBudget = p.price >= range.min && p.price < range.max;
      return matchesQuery && matchesBhk && matchesBudget;
    });
  }, [query, bhk, budget]);

  const reset = () => {
    setQuery("");
    setBhk("All");
    setBudget(0);
  };

  return (
    <section id="properties" className="relative bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
              Handpicked listings
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-brand sm:text-[2.6rem]">
              Homes on our desk right now
            </h2>
            <p className="mt-3 text-ink/65">
              A small, honest selection of flats across Karanjade and Panvel.
              Filter by size or budget — then call us for a site visit.
            </p>
          </div>
          <a
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
              "Hi Dream Home, please share the latest property list."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-brand/20 px-5 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-cream lg:self-auto"
          >
            <MessageCircle className="size-4" />
            Get the full list on WhatsApp
          </a>
        </div>

        <div className="mt-9 rounded-2xl border border-border bg-card p-4 shadow-[0_18px_50px_-35px_rgba(6,42,32,0.6)] sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by project, area or feature"
                className="h-12 w-full rounded-xl border border-border bg-cream/60 pl-11 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-gold focus:bg-white"
              />
            </label>

            <div className="flex flex-wrap items-center gap-2">
              {bhkOptions.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setBhk(option)}
                  className={cn(
                    "rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                    bhk === option
                      ? "border-brand bg-brand text-cream"
                      : "border-border bg-cream/40 text-ink/70 hover:border-brand/40 hover:text-brand"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <span className="hidden text-ink/40 sm:block">
                <SlidersHorizontal className="size-4" />
              </span>
              <select
                value={budget}
                onChange={(e) => setBudget(Number(e.target.value))}
                className="h-12 w-full rounded-xl border border-border bg-cream/60 px-3 text-sm font-medium text-ink outline-none focus:border-gold lg:w-auto"
              >
                {budgetOptions.map((option, i) => (
                  <option key={option.label} value={i}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-ink/50">
            <span>
              Showing {filtered.length} of {properties.length} properties
            </span>
            {(query || bhk !== "All" || budget !== 0) && (
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center gap-1 font-semibold text-brand hover:text-gold"
              >
                <X className="size-3.5" /> Clear filters
              </button>
            )}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-8 flex flex-col items-center rounded-2xl border border-dashed border-brand/20 bg-card px-6 py-16 text-center">
            <span className="grid size-14 place-items-center rounded-full bg-sand text-brand">
              <Search className="size-6" />
            </span>
            <h3 className="mt-4 font-display text-xl font-semibold text-brand">
              No homes match that combination
            </h3>
            <p className="mt-2 max-w-sm text-sm text-ink/60">
              Try widening the budget or clearing filters. New listings come in
              every week — we may have something off-market for you.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-5 rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-cream hover:bg-brand-dark"
            >
              Show all properties
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((property) => (
              <article
                key={property.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_60px_-45px_rgba(6,42,32,0.7)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_30px_60px_-35px_rgba(6,42,32,0.5)]"
              >
                <div className="relative overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={property.image}
                    alt={`${property.title} — ${property.bhk} BHK in ${property.location}`}
                    loading="lazy"
                    className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
                  <span className="absolute left-3 top-3 rounded-full bg-brand/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wide text-cream backdrop-blur">
                    {property.status}
                  </span>
                  {property.featured && (
                    <span className="absolute right-3 top-3 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wide text-brand-dark">
                      Featured
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 flex items-baseline gap-1.5">
                    <span className="font-display text-2xl font-semibold text-white drop-shadow">
                      {priceLabel(property.price)}
                    </span>
                    <span className="text-[0.65rem] font-medium text-white/80">
                      onwards
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-1.5 text-xs font-medium text-ink/55">
                    <MapPin className="size-3.5 text-gold" />
                    {property.location}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-brand">
                    {property.title}
                  </h3>

                  <div className="mt-4 grid grid-cols-3 divide-x divide-border rounded-xl bg-cream/70 py-2.5 text-center">
                    <span className="flex flex-col items-center gap-1 text-xs font-medium text-ink/70">
                      <BedDouble className="size-4 text-brand" />
                      {property.bhk} BHK
                    </span>
                    <span className="flex flex-col items-center gap-1 text-xs font-medium text-ink/70">
                      <Bath className="size-4 text-brand" />
                      {property.baths} Bath
                    </span>
                    <span className="flex flex-col items-center gap-1 text-xs font-medium text-ink/70">
                      <Maximize className="size-4 text-brand" />
                      {property.area} sq.ft
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelected(property)}
                    className="mt-4 flex w-full items-center justify-between rounded-xl border border-brand/15 px-4 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-cream"
                  >
                    View details
                    <ArrowRight className="size-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <DialogContent className="max-h-[92vh] w-[calc(100%-1.5rem)] max-w-2xl gap-0 overflow-y-auto border-border bg-card p-0 sm:rounded-3xl">
          {selected && (
            <>
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selected.image}
                  alt={`${selected.title} — ${selected.bhk} BHK in ${selected.location}`}
                  className="h-56 w-full object-cover sm:h-64"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <span className="rounded-full bg-gold px-3 py-1 text-[0.62rem] font-bold uppercase tracking-wide text-brand-dark">
                    {selected.status}
                  </span>
                  <DialogTitle className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {selected.title}
                  </DialogTitle>
                  <DialogDescription className="flex items-center gap-1.5 text-sm text-white/80">
                    <MapPin className="size-3.5" />
                    {selected.location}
                  </DialogDescription>
                </div>
              </div>

              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink/45">
                      All-inclusive price
                    </p>
                    <p className="font-display text-3xl font-semibold text-brand">
                      {priceLabel(selected.price)}
                      <span className="ml-1 text-sm font-medium text-ink/50">
                        onwards
                      </span>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {selected.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-brand"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 divide-x divide-border rounded-2xl border border-border py-3 text-center">
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-wide text-ink/45">
                      Configuration
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-brand">
                      {selected.bhk} BHK
                    </p>
                  </div>
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-wide text-ink/45">
                      Carpet area
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-brand">
                      {selected.area} sq.ft
                    </p>
                  </div>
                  <div>
                    <p className="text-[0.65rem] uppercase tracking-wide text-ink/45">
                      Bathrooms
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-brand">
                      {selected.baths}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-ink/70">
                  {selected.description}
                </p>

                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/45">
                    Amenities
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {selected.amenities.map((amenity) => (
                      <span
                        key={amenity}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border bg-cream/60 px-3 py-1.5 text-xs font-medium text-ink/75"
                      >
                        <Check className="size-3 text-brand" />
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={waLink(selected)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-brand-dark"
                  >
                    <MessageCircle className="size-4" />
                    Enquire on WhatsApp
                  </a>
                  <a
                    href={`tel:${site.phoneRaw}`}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-brand/20 px-5 py-3 text-sm font-semibold text-brand transition-colors hover:bg-brand/5"
                  >
                    <Phone className="size-4" />
                    {site.phoneDisplay}
                  </a>
                </div>
                <p className="mt-3 text-center text-[0.7rem] text-ink/45">
                  Site visits available all seven days. Prices are indicative and
                  subject to availability.
                </p>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
