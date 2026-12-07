import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { PropertyCard } from "@/components/property-card";
import { cities, popularSearches, properties } from "@/lib/data";

export function Properties() {
  const featuredProperties = properties.slice(0, 4);
  const featuredCities = cities.slice(0, 4);

  return (
    <div className="bg-white">
      <section className="container-mb py-14 sm:py-20">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Homes across India</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Featured properties
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-ink-soft">
                Explore homes picked from our listings. Refine your search to find the right fit.
            </p>
          </div>
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 rounded-full border border-hairline px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"
          >
            View all homes <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </section>

      <section id="cities" className="border-y border-hairline bg-[#f7f8f5]">
        <div className="container-mb py-10 sm:py-14">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand">Find your neighbourhood</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                Explore by city
              </h2>
            </div>
            <MapPin className="mb-1 size-5 text-brand" />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {featuredCities.map((city) => (
              <Link
                key={city.name}
                href={`/properties?q=${encodeURIComponent(city.name)}`}
                className="group relative min-h-36 overflow-hidden rounded-xl bg-ink sm:min-h-44"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={city.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14251f]/80 via-[#14251f]/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white sm:p-5">
                  <div>
                    <p className="text-lg font-semibold tracking-tight sm:text-xl">{city.name}</p>
                    <p className="mt-0.5 text-xs text-white/75">Explore homes</p>
                  </div>
                  <span className="grid size-9 place-items-center rounded-full border border-white/40 transition group-hover:bg-white group-hover:text-brand">
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="popular-searches" className="container-mb py-10 sm:py-12">
        <h2 className="text-xl font-semibold tracking-tight text-ink">Popular property searches</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {popularSearches.map((search) => (
            <Link
              key={search}
              href={`/properties?q=${encodeURIComponent(search.replace(/^(Flats|House|Villas|Plots|PG|Office|Shops) in? /, ""))}`}
              className="rounded-full border border-hairline bg-white px-3.5 py-2 text-xs font-medium text-ink-soft transition hover:border-brand/40 hover:text-brand"
            >
              {search}
            </Link>
          ))}
        </div>
      </section>

      <section className="container-mb py-12 sm:py-16">
        <div className="flex flex-col items-start justify-between gap-5 rounded-[28px] bg-brand-deep px-6 py-8 text-white sm:flex-row sm:items-center sm:px-10 sm:py-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/65">For homeowners</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Ready to find the right person for your place?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/75">
              Create a listing and share the details with people looking for a home.
            </p>
          </div>
          <Link
            href="/post-property"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-brand-deep transition hover:bg-brand-light"
          >
            List your property <ArrowRight className="size-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
