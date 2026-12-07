"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, MapPin, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";

const navigation = [
  { label: "Buy", href: "/properties?type=Buy" },
  { label: "Rent", href: "/properties?type=Rent" },
  { label: "New projects", href: "/properties?type=New%20Projects" },
  { label: "Commercial", href: "/properties?type=Commercial" },
  { label: "Property advice", href: "/#popular-searches" },
];

const cities = ["Bangalore", "Mumbai", "Hyderabad", "Pune", "New Delhi", "Chennai", "Gurgaon", "Noida"];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-white">
      <div className="container-mb flex h-[68px] items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Logo />
          <details className="group relative hidden sm:block">
            <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-medium text-ink-soft transition hover:bg-surface hover:text-ink">
              <MapPin className="size-4 text-brand" />
              Explore cities
              <ChevronDown className="size-3.5 transition group-open:rotate-180" />
            </summary>
            <div className="absolute left-0 top-full z-50 mt-2 w-72 rounded-xl border border-hairline bg-white p-3 shadow-xl">
              <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wide text-ink-soft">Popular locations</p>
              <div className="grid grid-cols-2 gap-1">
                {cities.map((city) => (
                  <Link
                    key={city}
                    href={`/properties?q=${encodeURIComponent(city)}`}
                    className="rounded-lg px-2 py-2 text-sm text-ink transition hover:bg-brand-light hover:text-brand"
                  >
                    {city}
                  </Link>
                ))}
              </div>
            </div>
          </details>
        </div>

        <div className="hidden items-center gap-5 sm:flex">
          <Link href="/#login" className="text-sm font-medium text-ink-soft transition hover:text-brand">
            Sign in
          </Link>
          <Link
            href="/post-property"
            className="inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Post property <span className="rounded bg-white/15 px-1.5 py-0.5 text-[10px] uppercase">Free</span>
          </Link>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-hairline text-ink sm:hidden"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <nav className="hidden border-t border-hairline sm:block" aria-label="Main navigation">
        <div className="container-mb flex h-11 items-center gap-7">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[13px] font-medium text-ink-soft transition hover:text-brand"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/properties"
            className="ml-auto inline-flex items-center gap-1 text-[13px] font-medium text-ink-soft transition hover:text-brand"
          >
            Browse all <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </nav>

      {mobileOpen && (
        <nav className="border-t border-hairline bg-white px-4 py-3 sm:hidden" aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-3 text-sm font-medium text-ink hover:bg-surface"
            >
              {item.label}
            </Link>
          ))}
          <div className="my-2 grid grid-cols-2 gap-1 border-t border-hairline pt-3">
            {cities.slice(0, 4).map((city) => (
              <Link
                key={city}
                href={`/properties?q=${encodeURIComponent(city)}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm text-ink-soft hover:bg-surface"
              >
                {city}
              </Link>
            ))}
          </div>
          <Link
            href="/post-property"
            onClick={() => setMobileOpen(false)}
            className="mt-2 block rounded-full bg-brand px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Post property for free
          </Link>
        </nav>
      )}
    </header>
  );
}
